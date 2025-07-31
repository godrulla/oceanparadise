const fs = require('fs');
const path = require('path');

// Price data for Block A and B units
const priceUpdates = {
  'A': {
    // Floor 1 - 1BR units
    'A-101': { price: 669300, size: 113.63, bedrooms: 2, available: true },
    'A-102': { price: 487400, size: 86.88, bedrooms: 2, available: true },
    'A-103': { price: 464300, size: 86.88, bedrooms: 2, available: true },
    'A-104': { price: 447000, size: 87.88, bedrooms: 2, available: true },
    'A-105': { price: 426200, size: 87.88, bedrooms: 2, available: true },
    'A-106': { price: 400800, size: 86.88, bedrooms: 2, available: true },
    'A-107': { price: 382300, size: 86.88, bedrooms: 2, available: true },
    'A-108': { price: 363800, size: 86.88, bedrooms: 2, available: true },
    'A-109': { price: 346300, size: 86.88, bedrooms: 2, available: true },
    'A-110': { price: 333800, size: 87.88, bedrooms: 2, available: true },
    'A-111': { price: 317600, size: 87.88, bedrooms: 2, available: true },
    'A-112': { price: 299200, size: 86.88, bedrooms: 2, available: true },
    'A-114': { price: 285300, size: 86.88, bedrooms: 2, available: true },
    'A-115': { price: 358000, size: 113.63, bedrooms: 2, available: true },
    
    // Floor 2 - 2BR units
    'A-201': { price: 1131900, size: 226.62, bedrooms: 2, available: true },
    'A-202': { price: 512800, size: 86.88, bedrooms: 2, available: true },
    'A-203': { price: 487400, size: 86.88, bedrooms: 2, available: true },
    'A-204': { price: 468900, size: 87.88, bedrooms: 2, available: true },
    'A-205': { price: 448100, size: 87.88, bedrooms: 2, available: true },
    'A-206': { price: 421600, size: 86.88, bedrooms: 2, available: true },
    'A-207': { price: 401900, size: 86.88, bedrooms: 2, available: true },
    'A-208': { price: 383500, size: 86.88, bedrooms: 2, available: true },
    'A-209': { price: 363800, size: 86.88, bedrooms: 2, available: true },
    'A-210': { price: 349900, size: 87.88, bedrooms: 2, available: true },
    'A-211': { price: 333600, size: 87.88, bedrooms: 2, available: true },
    'A-212': { price: 314200, size: 86.88, bedrooms: 2, available: true },
    'A-214': { price: 300300, size: 86.88, bedrooms: 2, available: true },
    'A-215': { price: 373100, size: 113.63, bedrooms: 2, available: true },
    
    // Floor 3
    'A-301': { price: 1131900, size: 226.62, bedrooms: 2, available: false },
    'A-302': { price: 537100, size: 86.88, bedrooms: 2, available: false },
    'A-303': { price: 512800, size: 87.88, bedrooms: 2, available: false },
    'A-304': { price: 494300, size: 87.88, bedrooms: 2, available: false },
    'A-305': { price: 468900, size: 86.88, bedrooms: 2, available: false },
    'A-306': { price: 441200, size: 86.88, bedrooms: 2, available: true },
    'A-307': { price: 421600, size: 86.88, bedrooms: 2, available: true },
    'A-308': { price: 401900, size: 86.88, bedrooms: 2, available: true },
    'A-309': { price: 318200, size: 87.88, bedrooms: 2, available: true },
    'A-310': { price: 369600, size: 87.88, bedrooms: 2, available: true },
    'A-311': { price: 349900, size: 86.88, bedrooms: 2, available: true },
    'A-312': { price: 329200, size: 86.88, bedrooms: 2, available: true },
    'A-314': { price: 392700, size: 113.63, bedrooms: 2, available: true },
    
    // Floor 4 - Penthouse
    'A-401': { price: 1152700, size: 200.63, bedrooms: 2, available: true },
    'A-402': { price: 845500, size: 179.72, bedrooms: 2, available: true },
    'A-403': { price: 815400, size: 179.72, bedrooms: 2, available: true },
    'A-404': { price: 776200, size: 176.87, bedrooms: 2, available: true },
    'A-405': { price: 731100, size: 176.87, bedrooms: 2, available: true },
    'A-406': { price: 695300, size: 176.87, bedrooms: 2, available: true },
    'A-407': { price: 662900, size: 176.87, bedrooms: 2, available: true },
    'A-408': { price: 630630, size: 179.72, bedrooms: 2, available: true },
    'A-409': { price: 608700, size: 179.72, bedrooms: 2, available: true },
    'A-410': { price: 579800, size: 176.87, bedrooms: 2, available: true },
    'A-411': { price: 545200, size: 176.87, bedrooms: 2, available: true },
    'A-412': { price: 646800, size: 200.63, bedrooms: 2, available: true }
  },
  'B': {
    // Floor 1 - 1BR units (based on the data showing 1.00 bathrooms)
    'B-101': { price: 267500, size: 65.16, bedrooms: 1, bathrooms: 1, available: true },
    'B-102': { price: 267500, size: 65.16, bedrooms: 1, bathrooms: 1, available: true },
    'B-103': { price: 267500, size: 67.83, bedrooms: 1, bathrooms: 1, available: true },
    'B-104': { price: 267500, size: 67.83, bedrooms: 1, bathrooms: 1, available: true },
    'B-105': { price: 267500, size: 65.16, bedrooms: 1, bathrooms: 1, available: true },
    'B-106': { price: 267500, size: 65.16, bedrooms: 1, bathrooms: 1, available: true },
    'B-107': { price: 267500, size: 65.16, bedrooms: 1, bathrooms: 1, available: true },
    'B-108': { price: 311900, size: 76.02, bedrooms: 1, bathrooms: 1, available: true },
    'B-109': { price: 346300, size: 86.88, bedrooms: 2, available: false },
    'B-110': { price: 333800, size: 87.88, bedrooms: 2, available: false },
    'B-111': { price: 317600, size: 87.88, bedrooms: 2, available: false },
    'B-112': { price: 299200, size: 86.88, bedrooms: 2, available: false },
    'B-114': { price: 285300, size: 86.88, bedrooms: 2, available: false },
    'B-115': { price: 358000, size: 113.63, bedrooms: 2, available: true },
    
    // Floor 2
    'B-201': { price: 1131900, size: 226.62, bedrooms: 2, available: true },
    'B-202': { price: 512800, size: 86.88, bedrooms: 2, available: true },
    'B-203': { price: 487400, size: 86.88, bedrooms: 2, available: true },
    'B-204': { price: 468900, size: 87.88, bedrooms: 2, available: true },
    'B-205': { price: 448100, size: 87.88, bedrooms: 2, available: true },
    'B-206': { price: 421600, size: 86.88, bedrooms: 2, available: true },
    'B-207': { price: 401900, size: 86.88, bedrooms: 2, available: true },
    'B-208': { price: 383500, size: 86.88, bedrooms: 2, available: true },
    'B-209': { price: 363800, size: 86.88, bedrooms: 2, available: true },
    'B-210': { price: 349900, size: 87.88, bedrooms: 2, available: true },
    'B-211': { price: 333600, size: 87.88, bedrooms: 2, available: true },
    'B-212': { price: 314200, size: 86.88, bedrooms: 2, available: true },
    'B-214': { price: 300300, size: 86.88, bedrooms: 2, available: true },
    'B-215': { price: 373100, size: 113.63, bedrooms: 2, available: true },
    
    // Floor 3
    'B-301': { price: 1131900, size: 226.62, bedrooms: 2, available: true },
    'B-302': { price: 537100, size: 86.88, bedrooms: 2, available: true },
    'B-303': { price: 512800, size: 87.88, bedrooms: 2, available: true },
    'B-304': { price: 494300, size: 87.88, bedrooms: 2, available: true },
    'B-305': { price: 468900, size: 86.88, bedrooms: 2, available: true },
    'B-306': { price: 441200, size: 86.88, bedrooms: 2, available: true },
    'B-307': { price: 421600, size: 86.88, bedrooms: 2, available: true },
    'B-308': { price: 401900, size: 86.88, bedrooms: 2, available: true },
    'B-309': { price: 318200, size: 87.88, bedrooms: 2, available: true },
    'B-310': { price: 369600, size: 87.88, bedrooms: 2, available: true },
    'B-311': { price: 349900, size: 86.88, bedrooms: 2, available: true },
    'B-312': { price: 329200, size: 86.88, bedrooms: 2, available: true },
    'B-314': { price: 392700, size: 113.63, bedrooms: 2, available: true },
    
    // Floor 4
    'B-401': { price: 1152700, size: 200.63, bedrooms: 2, available: true },
    'B-402': { price: 845500, size: 179.72, bedrooms: 2, available: true },
    'B-403': { price: 815400, size: 179.72, bedrooms: 2, available: true },
    'B-404': { price: 776200, size: 176.87, bedrooms: 2, available: true },
    'B-405': { price: 731100, size: 176.87, bedrooms: 2, available: true },
    'B-406': { price: 695300, size: 176.87, bedrooms: 2, available: true },
    'B-407': { price: 662900, size: 176.87, bedrooms: 2, available: true },
    'B-408': { price: 630630, size: 179.72, bedrooms: 2, available: true },
    'B-409': { price: 608700, size: 179.72, bedrooms: 2, available: true },
    'B-410': { price: 579800, size: 176.87, bedrooms: 2, available: true },
    'B-411': { price: 545200, size: 176.87, bedrooms: 2, available: true },
    'B-412': { price: 646800, size: 200.63, bedrooms: 2, available: false }
  }
};

function updateMarkdownFile(filePath, updates) {
  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${filePath}`);
    return false;
  }

  let content = fs.readFileSync(filePath, 'utf8');
  let updated = false;

  // Update total price
  if (updates.price !== undefined) {
    const priceRegex = /(\*\*Total Price:\*\*\s*\$)([\d.]+)/;
    if (priceRegex.test(content)) {
      content = content.replace(priceRegex, `$1${updates.price}`);
      updated = true;
    }
  }

  // Update size in square meters
  if (updates.size !== undefined) {
    const sizeM2Regex = /(\*\*Size \(sq\. meters\):\*\*\s*)([\d.]+)/;
    if (sizeM2Regex.test(content)) {
      content = content.replace(sizeM2Regex, `$1${updates.size}`);
      updated = true;
    }

    // Calculate and update square feet (1 sq meter = 10.764 sq feet)
    const sqFeet = (updates.size * 10.764).toFixed(2);
    const sizeFtRegex = /(\*\*Size \(sq\. feet\):\*\*\s*)([\d.]+)/;
    if (sizeFtRegex.test(content)) {
      content = content.replace(sizeFtRegex, `$1${sqFeet}`);
      updated = true;
    }

    // Calculate and update price per sq meter
    const pricePerM2 = (updates.price / updates.size).toFixed(2);
    const pricePerM2Regex = /(\*\*Price per sq\. meter:\*\*\s*\$)([\d.]+)/;
    if (pricePerM2Regex.test(content)) {
      content = content.replace(pricePerM2Regex, `$1${pricePerM2}`);
      updated = true;
    }
  }

  // Update availability (sold status)
  if (updates.available !== undefined) {
    const soldStatus = updates.available ? 'No' : 'Yes';
    const soldRegex = /(\*\*Sold:\*\*\s*)(Yes|No)/;
    if (soldRegex.test(content)) {
      content = content.replace(soldRegex, `$1${soldStatus}`);
      updated = true;
    }
  }

  // Update bedrooms
  if (updates.bedrooms !== undefined) {
    const bedroomsRegex = /(\*\*Bedrooms:\*\*\s*)(\d+)/;
    if (bedroomsRegex.test(content)) {
      content = content.replace(bedroomsRegex, `$1${updates.bedrooms}`);
      updated = true;
    }
  }

  if (updated) {
    fs.writeFileSync(filePath, content);
    console.log(`✅ Updated: ${filePath}`);
    return true;
  } else {
    console.log(`⚠️  No updates made to: ${filePath}`);
    return false;
  }
}

function getPropertyType(bedrooms, size) {
  if (size > 150) return 'penthouse';
  if (bedrooms === 2) return '2-bedroom';
  if (bedrooms === 1) return '1-bedroom';
  return 'studio';
}

// Main update function
function updatePrices() {
  const apartmentsPath = path.join(__dirname, '..', 'src', 'app', 'docs', 'apartments');
  let totalUpdated = 0;
  let totalSkipped = 0;

  Object.entries(priceUpdates).forEach(([block, units]) => {
    console.log(`\n📁 Processing Block ${block}...`);
    
    Object.entries(units).forEach(([unitId, updates]) => {
      // File path follows the pattern: apartments/A/A-101.md
      const filePath = path.join(apartmentsPath, block, `${unitId}.md`);
      
      if (updateMarkdownFile(filePath, updates)) {
        totalUpdated++;
      } else {
        totalSkipped++;
      }
    });
  });

  console.log(`\n🎉 Update complete!`);
  console.log(`✅ Updated: ${totalUpdated} files`);
  console.log(`⏭️  Skipped: ${totalSkipped} files`);
}

// Run the update
updatePrices();