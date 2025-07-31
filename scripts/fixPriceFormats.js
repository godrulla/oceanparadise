const fs = require('fs');
const path = require('path');

// Simple script to fix price formatting issues across all apartment files
function fixPriceFormats() {
  const apartmentsPath = path.join(__dirname, '..', 'src', 'app', 'docs', 'apartments');
  let totalUpdated = 0;

  console.log('🔧 Fixing price formatting across all apartment files...');

  // Get all building directories
  const buildings = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  
  buildings.forEach(building => {
    const buildingPath = path.join(apartmentsPath, building);
    if (!fs.existsSync(buildingPath)) return;
    
    console.log(`\\n📁 Processing Building ${building}...`);
    
    const files = fs.readdirSync(buildingPath).filter(file => file.endsWith('.md'));
    
    files.forEach(file => {
      const filePath = path.join(buildingPath, file);
      let content = fs.readFileSync(filePath, 'utf8');
      let updated = false;
      
      // Fix decimal price formatting (e.g., $171600.0 -> $171,600)
      const priceRegex = /(\\*\\*Total Price:\\*\\*\\s*\\$)([\\d.]+)/;
      const priceMatch = content.match(priceRegex);
      if (priceMatch) {
        const price = parseFloat(priceMatch[2]);
        const formattedPrice = Math.round(price).toLocaleString('en-US');
        content = content.replace(priceRegex, `$1${formattedPrice}`);
        updated = true;
      }
      
      // Fix price per sq meter formatting
      const pricePerM2Regex = /(\\*\\*Price per sq\\. meter:\\*\\*\\s*\\$)([\\d.]+)/;
      const pricePerM2Match = content.match(pricePerM2Regex);
      if (pricePerM2Match) {
        const pricePerM2 = parseFloat(pricePerM2Match[2]);
        const formattedPricePerM2 = pricePerM2.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        content = content.replace(pricePerM2Regex, `$1${formattedPricePerM2}`);
        updated = true;
      }
      
      if (updated) {
        fs.writeFileSync(filePath, content);
        console.log(`✅ Updated: ${file}`);
        totalUpdated++;
      }
    });
  });

  console.log(`\\n🎉 Formatting update complete!`);
  console.log(`✅ Updated: ${totalUpdated} files`);
}

// Run the fix
fixPriceFormats();