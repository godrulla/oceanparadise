# Ocean Paradise - Property Inventory Update Guide

This guide explains how to update property prices and availability when you receive new PDF price lists.

## Quick Start

When you receive a new PDF price list:

```bash
npm run update:inventory ~/Downloads/your-price-list.pdf
```

That's it! The script will:
1. ✅ Extract data from the PDF
2. ✅ Compare with current inventory
3. ✅ Show you all changes
4. ✅ Ask for confirmation
5. ✅ Apply updates
6. ✅ Rebuild properties.json
7. ✅ Create automatic backup

## Detailed Instructions

### Step 1: Save the PDF

When you receive a new price list PDF from the development team:
- Save it to your Downloads folder (or anywhere on your computer)
- Note the full path to the file

### Step 2: Run the Update Command

Open your terminal and navigate to the project:

```bash
cd ocean-paradise-website
```

Run the update command with the PDF path:

```bash
npm run update:inventory ~/Downloads/ocean-paradise-prices.pdf
```

**Alternative command** (if you prefer using the script directly):

```bash
python3 scripts/updateInventoryFromPDF.py ~/Downloads/ocean-paradise-prices.pdf
```

### Step 3: Review Changes

The script will display a summary of all changes:

**Example output:**
```
============================================================
                     CHANGES SUMMARY
============================================================

  Total changes detected: 8
  Price changes: 3
  Status changes: 5

💰 PRICE CHANGES:
  A-101: $680000 → $689500 (+$9,500)
  B-205: $455000 → $461600 (+$6,600)

🔄 STATUS CHANGES:

  Now Sold/Reserved:
    J-203: Available → Reservado
    C-110: Available → Reserva

  Now Available:
    D-302: Sold → Available
    D-303: Sold → Available
```

### Step 4: Confirm Updates

The script will ask for confirmation:

```
Apply these changes? (y/n):
```

- Type `y` and press Enter to apply the changes
- Type `n` to cancel without making any changes

### Step 5: Done!

If you confirm, the script will:
- ✅ Create a timestamped backup of your current inventory
- ✅ Update the property_inventory.csv file
- ✅ Rebuild the properties.json file
- ✅ Display success message

```
============================================================
                   UPDATE COMPLETE ✓
============================================================

✓ Inventory has been updated successfully!
ℹ Changes are now live. Restart dev server if needed.
```

## Understanding Status Types

The script handles all standard status types from the PDF:

| PDF Status | Meaning | Website Display |
|-----------|---------|-----------------|
| **Disponible** | Available for sale | Available |
| **Vendido** | Sold | Sold |
| **Reservado** | Reserved by client | Sold/Reserved |
| **Reserva** | Reserved | Sold/Reserved |
| **Bloqueado** | Blocked/Hold | Sold/Reserved |
| *(empty)* | Available | Available |

> **Note:** Reserved, Blocked, and Sold units all show as unavailable on the website.

## What Gets Updated

The script updates two types of information:

### 1. Status Changes
- Units changing from Available → Sold/Reserved
- Units changing from Sold → Available (if deals fall through)

### 2. Price Changes
- New listing prices for any unit
- Automatically recalculates price per square meter

## Automatic Backups

Every time you run an update, the script creates a backup:

**Location:** `public/property_inventory_backup_YYYYMMDD_HHMMSS.csv`

**Example:** `property_inventory_backup_20260121_143052.csv`

These backups are kept permanently so you can restore if needed.

## Troubleshooting

### PDF Not Found Error

```
✗ PDF file not found: ~/Downloads/prices.pdf
```

**Solution:** Check the file path is correct. Use tab completion in terminal to avoid typos.

### No Changes Detected

```
✓ No changes detected. Inventory is up to date!
```

**Meaning:** The PDF contains the same data as your current inventory. No action needed.

### pdftotext Not Found

```
✗ pdftotext not found. Please install poppler-utils
```

**Solution (macOS):**
```bash
brew install poppler
```

**Solution (Ubuntu/Linux):**
```bash
sudo apt-get install poppler-utils
```

### Properties.json Rebuild Failed

If the CSV updates but properties.json rebuild fails:

```bash
npm run build:properties
```

This manually rebuilds the JSON file from the updated CSV.

## Advanced Usage

### Update from Multiple PDFs

If you have several PDFs to process:

```bash
npm run update:inventory ~/Downloads/update1.pdf
npm run update:inventory ~/Downloads/update2.pdf
npm run update:inventory ~/Downloads/update3.pdf
```

Each update is independent and creates its own backup.

### Restore from Backup

If you need to undo an update:

1. Find your backup file in `public/` folder
2. Copy it back to replace the main file:

```bash
cp public/property_inventory_backup_20260121_143052.csv public/property_inventory.csv
npm run build:properties
```

## Checking Website Changes

After updating, you can immediately see changes:

### If dev server is running:
The changes should be live within seconds. Refresh your browser.

### If dev server is NOT running:
```bash
npm run dev
```

Then visit http://localhost:3000/properties to see updated inventory.

## Workflow Summary

```
1. Receive PDF → 2. Run update command → 3. Review changes →
4. Confirm → 5. Done! ✓
```

**Time required:** ~30 seconds per update

## Support Files

The update system uses these files:

```
ocean-paradise-website/
├── scripts/
│   ├── updateInventoryFromPDF.py      # Main update script
│   └── buildPropertiesFromCSV.js      # JSON builder
├── public/
│   ├── property_inventory.csv         # Current inventory (updated)
│   └── property_inventory_backup_*.csv # Auto backups
└── src/lib/data/
    └── properties.json                # Website data (rebuilt)
```

## FAQ

**Q: Can I update just one property manually?**
A: Yes, edit `public/property_inventory.csv` directly, then run `npm run build:properties`

**Q: What if the PDF format changes?**
A: The script looks for the standard format: `Block-Unit m2 Beds Price Status`. If the format changes significantly, contact your developer.

**Q: Are updates immediate on the live website?**
A: Updates are immediate in development. For production, you need to redeploy the website after updating.

**Q: Can I schedule automatic updates?**
A: Not currently. Updates require manual confirmation to review changes before applying.

**Q: What if two people update at the same time?**
A: The script creates backups, so no data is lost. The last update wins. Coordinate updates within your team.

## Best Practices

✅ **DO:**
- Review all changes before confirming
- Run updates as soon as you receive new PDFs
- Keep backup files for at least 30 days
- Test on dev server before deploying to production

❌ **DON'T:**
- Don't skip the confirmation step
- Don't delete backup files immediately
- Don't edit both CSV and run updates simultaneously
- Don't forget to rebuild properties.json if you edit CSV manually

## Need Help?

If you encounter issues not covered in this guide, contact your development team with:
- The exact error message
- The PDF file you're trying to process
- Your most recent backup file

---

**Last Updated:** January 21, 2026
**Script Version:** 1.0
