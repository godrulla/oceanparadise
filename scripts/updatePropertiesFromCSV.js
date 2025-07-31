

const fs = require('fs');
const path = require('path');

const csvPath = path.join(__dirname, '../public/property_inventory.csv');
const apartmentsDir = path.join(__dirname, '../src/app/docs/apartments');

function parseCSV(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const rows = content.trim().split('\n');
  const headers = rows[0].split(',');
  return rows.slice(1).map(row => {
    const values = row.split(',');
    return headers.reduce((obj, header, index) => {
      obj[header.trim()] = values[index].trim();
      return obj;
    }, {});
  });
}

function updateMarkdownFile(filePath, updates) {
  if (!fs.existsSync(filePath)) {
    console.warn(`File not found, skipping: ${filePath}`);
    return false;
  }

  let content = fs.readFileSync(filePath, 'utf8');
  let updated = false;

  // Update Total Price
  const priceRegex = /(\**Total Price:\**\s*\$)([\d,.]+|null)/;
  const newPrice = updates.Total_Price ? `$${parseFloat(updates.Total_Price).toLocaleString('en-US')}` : 'null';
  if (priceRegex.test(content)) {
    content = content.replace(priceRegex, `$1${newPrice}`);
  } else {
    content += `\n- \**Total Price:\** ${newPrice}`;
  }
  updated = true;

  // Update Sold status
  const soldRegex = /(\**Sold:\**\s*)(Yes|No)/;
  const newSoldStatus = updates.Sold === 'Yes' ? 'Yes' : 'No';
  if (soldRegex.test(content)) {
    content = content.replace(soldRegex, `$1${newSoldStatus}`);
  } else {
    content += `\n- \**Sold:\** ${newSoldStatus}`;
  }
  updated = true;

  if (updated) {
    fs.writeFileSync(filePath, content);
    console.log(`✅ Updated: ${path.basename(filePath)}`);
    return true;
  }
  return false;
}

function syncPropertiesFromCSV() {
  console.log('Starting property sync from CSV...');
  const properties = parseCSV(csvPath);
  let updatedCount = 0;
  let skippedCount = 0;

  for (const prop of properties) {
    if (!prop.Bloque || !prop.Apartment) continue;

    const blockDir = path.join(apartmentsDir, prop.Bloque);
    if (!fs.existsSync(blockDir)) {
      console.warn(`Block directory not found, skipping: ${blockDir}`);
      skippedCount++;
      continue;
    }

    const mdPath = path.join(blockDir, `${prop.Apartment}.md`);
    if (updateMarkdownFile(mdPath, prop)) {
      updatedCount++;
    } else {
      skippedCount++;
    }
  }

  console.log('\nSync complete!');
  console.log(`Updated ${updatedCount} properties.`);
  console.log(`Skipped ${skippedCount} properties.`);
}

syncPropertiesFromCSV();
