#!/usr/bin/env python3
"""
Ocean Paradise - Property Inventory Update Script

This script automates the process of updating property inventory from PDF price lists.
It handles status changes (Sold, Reserved, Available) and price updates.

Usage:
    python3 scripts/updateInventoryFromPDF.py <path-to-pdf>

Example:
    python3 scripts/updateInventoryFromPDF.py ~/Downloads/ocean_paradise_prices.pdf
"""

import sys
import os
import csv
import re
import subprocess
from datetime import datetime
from collections import Counter

# Color codes for terminal output
class Colors:
    HEADER = '\033[95m'
    BLUE = '\033[94m'
    CYAN = '\033[96m'
    GREEN = '\033[92m'
    YELLOW = '\033[93m'
    RED = '\033[91m'
    END = '\033[0m'
    BOLD = '\033[1m'

def print_header(text):
    print(f"\n{Colors.BOLD}{Colors.HEADER}{'='*60}{Colors.END}")
    print(f"{Colors.BOLD}{Colors.HEADER}{text.center(60)}{Colors.END}")
    print(f"{Colors.BOLD}{Colors.HEADER}{'='*60}{Colors.END}\n")

def print_success(text):
    print(f"{Colors.GREEN}✓ {text}{Colors.END}")

def print_warning(text):
    print(f"{Colors.YELLOW}⚠ {text}{Colors.END}")

def print_error(text):
    print(f"{Colors.RED}✗ {text}{Colors.END}")

def print_info(text):
    print(f"{Colors.CYAN}ℹ {text}{Colors.END}")

def extract_pdf_text(pdf_path):
    """Extract text from PDF using pdftotext"""
    print_info(f"Extracting text from PDF: {os.path.basename(pdf_path)}")

    temp_txt = "/tmp/ocean_paradise_update.txt"

    try:
        result = subprocess.run(
            ['pdftotext', '-layout', pdf_path, temp_txt],
            check=True,
            capture_output=True,
            text=True
        )

        with open(temp_txt, 'r', encoding='utf-8') as f:
            content = f.read()

        print_success(f"Extracted {len(content)} characters from PDF")
        return content

    except subprocess.CalledProcessError as e:
        print_error(f"Failed to extract PDF: {e}")
        return None
    except FileNotFoundError:
        print_error("pdftotext not found. Please install poppler-utils:")
        print("  macOS: brew install poppler")
        print("  Ubuntu: sudo apt-get install poppler-utils")
        return None

def parse_pdf_content(content):
    """Parse property data from extracted PDF text"""
    print_info("Parsing property data from PDF...")

    # Pattern to match property lines
    # Format: Building-Unit# m2 Bedrooms Price Status (optional)
    pattern = r'([A-Z])-(\d{3})\s+([\d.]+)\s+(\d+)\s+([\d,]+\.00)?\s*(Vendido|Reservado|Bloqueado|Reserva|Disponible)?'

    matches = re.findall(pattern, content)

    if not matches:
        print_warning("No property data found in PDF. Check format.")
        return []

    properties = []
    for match in matches:
        building, unit_num, m2, bedrooms, price, status = match
        apt_id = f"{building}-{unit_num}"

        # Clean price (remove commas and .00)
        price_clean = price.replace(',', '').replace('.00', '') if price else ''

        # Default status is available if not specified
        status_final = status if status else 'Disponible'

        # Only include residential units (1+ bedrooms)
        if bedrooms != '0':
            properties.append({
                'apartment': apt_id,
                'm2': m2,
                'bedrooms': bedrooms,
                'price': price_clean,
                'status': status_final
            })

    print_success(f"Parsed {len(properties)} residential units from PDF")
    return properties

def load_current_inventory(csv_path):
    """Load current property inventory from CSV"""
    print_info(f"Loading current inventory from CSV...")

    if not os.path.exists(csv_path):
        print_error(f"CSV file not found: {csv_path}")
        return {}

    inventory = {}
    with open(csv_path, 'r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        for row in reader:
            inventory[row['Apartment']] = row

    print_success(f"Loaded {len(inventory)} properties from current inventory")
    return inventory

def map_status_to_sold(status):
    """Map PDF status to CSV Sold field"""
    status_mapping = {
        'Vendido': 'Yes',      # Sold
        'Reservado': 'Yes',    # Reserved
        'Bloqueado': 'Yes',    # Blocked
        'Reserva': 'Yes',      # Reserve
        'Disponible': 'No',    # Available
        '': 'No'               # Empty = Available
    }
    return status_mapping.get(status, 'No')

def compare_inventories(current, pdf_data):
    """Compare current inventory with PDF data and identify changes"""
    print_info("Comparing inventories...")

    price_changes = []
    status_changes = []
    missing_in_pdf = []

    for apt in current:
        if apt in pdf_data:
            curr = current[apt]
            new = pdf_data[apt]

            # Compare prices
            curr_price = curr.get('Total_Price', '').replace(',', '').strip()
            new_price = new['price'].strip()

            if new_price and curr_price != new_price:
                try:
                    diff = float(new_price) - float(curr_price) if curr_price else 0
                    price_changes.append({
                        'apt': apt,
                        'old': curr_price,
                        'new': new_price,
                        'diff': diff
                    })
                except ValueError:
                    pass

            # Compare status
            curr_sold = curr.get('Sold', 'No')
            new_sold = map_status_to_sold(new['status'])

            if curr_sold != new_sold:
                status_changes.append({
                    'apt': apt,
                    'old_sold': curr_sold,
                    'new_sold': new_sold,
                    'pdf_status': new['status']
                })
        else:
            missing_in_pdf.append(apt)

    return {
        'price_changes': price_changes,
        'status_changes': status_changes,
        'missing_in_pdf': missing_in_pdf
    }

def display_changes(changes):
    """Display summary of changes"""
    price_changes = changes['price_changes']
    status_changes = changes['status_changes']
    missing = changes['missing_in_pdf']

    print_header("CHANGES SUMMARY")

    # Overall stats
    total_changes = len(price_changes) + len(status_changes)
    print(f"  Total changes detected: {Colors.BOLD}{total_changes}{Colors.END}")
    print(f"  Price changes: {len(price_changes)}")
    print(f"  Status changes: {len(status_changes)}")

    if missing:
        print_warning(f"{len(missing)} units in current CSV not found in PDF")

    # Price changes
    if price_changes:
        print(f"\n{Colors.BOLD}💰 PRICE CHANGES:{Colors.END}")
        for change in price_changes:
            diff_str = f"+${change['diff']:,.0f}" if change['diff'] > 0 else f"-${abs(change['diff']):,.0f}"
            color = Colors.GREEN if change['diff'] > 0 else Colors.RED
            print(f"  {change['apt']}: ${change['old']} → ${change['new']} ({color}{diff_str}{Colors.END})")

    # Status changes
    if status_changes:
        print(f"\n{Colors.BOLD}🔄 STATUS CHANGES:{Colors.END}")

        # Group by status type
        now_sold = [c for c in status_changes if c['new_sold'] == 'Yes']
        now_available = [c for c in status_changes if c['new_sold'] == 'No']

        if now_sold:
            print(f"\n  {Colors.RED}Now Sold/Reserved:{Colors.END}")
            for change in now_sold:
                print(f"    {change['apt']}: Available → {change['pdf_status']}")

        if now_available:
            print(f"\n  {Colors.GREEN}Now Available:{Colors.END}")
            for change in now_available:
                print(f"    {change['apt']}: Sold → Available")

    if not price_changes and not status_changes:
        print_success("No changes detected. Inventory is up to date!")
        return False

    return True

def apply_updates(csv_path, current, pdf_data, changes):
    """Apply updates to CSV file"""
    print_info("Applying updates to CSV...")

    # Create backup
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    backup_path = csv_path.replace('.csv', f'_backup_{timestamp}.csv')

    import shutil
    shutil.copy2(csv_path, backup_path)
    print_success(f"Backup created: {os.path.basename(backup_path)}")

    # Update rows
    updated_count = 0
    header = None
    rows = []

    with open(csv_path, 'r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        header = reader.fieldnames

        for row in reader:
            apt = row['Apartment']

            if apt in pdf_data:
                pdf_row = pdf_data[apt]

                # Update status
                new_sold = map_status_to_sold(pdf_row['status'])
                if row['Sold'] != new_sold:
                    row['Sold'] = new_sold
                    updated_count += 1

                # Update price
                if pdf_row['price'] and row['Total_Price'] != pdf_row['price']:
                    row['Total_Price'] = pdf_row['price']

                    # Recalculate price_per_m2
                    if row['m2']:
                        try:
                            row['Price_per_m2'] = f"{float(pdf_row['price']) / float(row['m2']):.2f}"
                        except (ValueError, ZeroDivisionError):
                            pass

                    updated_count += 1

            rows.append(row)

    # Write updated CSV
    with open(csv_path, 'w', newline='', encoding='utf-8') as f:
        writer = csv.DictWriter(f, fieldnames=header)
        writer.writeheader()
        writer.writerows(rows)

    print_success(f"Updated {updated_count} records in CSV")
    return True

def rebuild_properties_json():
    """Rebuild properties.json from updated CSV"""
    print_info("Rebuilding properties.json...")

    try:
        result = subprocess.run(
            ['npm', 'run', 'build:properties'],
            check=True,
            capture_output=True,
            text=True,
            cwd='/Users/mando/Desktop/🏢 Business-Projects/Other-Business/Ocean Paradise/ocean-paradise-website'
        )

        # Parse output to get stats
        output = result.stdout
        if 'Available:' in output:
            # Extract availability stats
            for line in output.split('\n'):
                if 'Available:' in line:
                    print_success(line.strip())

        print_success("properties.json rebuilt successfully")
        return True

    except subprocess.CalledProcessError as e:
        print_error(f"Failed to rebuild properties.json: {e}")
        return False

def main():
    """Main update workflow"""
    if len(sys.argv) < 2:
        print_error("Usage: python3 updateInventoryFromPDF.py <path-to-pdf>")
        print("\nExample:")
        print("  python3 scripts/updateInventoryFromPDF.py ~/Downloads/prices.pdf")
        sys.exit(1)

    pdf_path = sys.argv[1]

    # Validate PDF exists
    if not os.path.exists(pdf_path):
        print_error(f"PDF file not found: {pdf_path}")
        sys.exit(1)

    print_header("OCEAN PARADISE - INVENTORY UPDATE")
    print(f"PDF: {os.path.basename(pdf_path)}")
    print(f"Date: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")

    # Step 1: Extract PDF text
    pdf_content = extract_pdf_text(pdf_path)
    if not pdf_content:
        sys.exit(1)

    # Step 2: Parse PDF data
    pdf_data = parse_pdf_content(pdf_content)
    if not pdf_data:
        sys.exit(1)

    # Convert to dict for easy lookup
    pdf_dict = {prop['apartment']: prop for prop in pdf_data}

    # Step 3: Load current inventory
    csv_path = '/Users/mando/Desktop/🏢 Business-Projects/Other-Business/Ocean Paradise/ocean-paradise-website/public/property_inventory.csv'
    current = load_current_inventory(csv_path)
    if not current:
        sys.exit(1)

    # Step 4: Compare inventories
    changes = compare_inventories(current, pdf_dict)

    # Step 5: Display changes
    has_changes = display_changes(changes)

    if not has_changes:
        print_header("UPDATE COMPLETE - NO CHANGES")
        sys.exit(0)

    # Step 6: Confirm before applying
    print(f"\n{Colors.BOLD}Apply these changes? (y/n): {Colors.END}", end='')
    response = input().strip().lower()

    if response != 'y':
        print_warning("Update cancelled by user")
        sys.exit(0)

    # Step 7: Apply updates
    if not apply_updates(csv_path, current, pdf_dict, changes):
        sys.exit(1)

    # Step 8: Rebuild properties.json
    if not rebuild_properties_json():
        print_warning("CSV updated but properties.json rebuild failed")
        print_info("You can manually rebuild with: npm run build:properties")
        sys.exit(1)

    print_header("UPDATE COMPLETE ✓")
    print_success("Inventory has been updated successfully!")
    print_info("Changes are now live. Restart dev server if needed.")

if __name__ == '__main__':
    main()
