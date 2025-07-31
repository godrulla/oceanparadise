#!/usr/bin/env node

/**
 * Build-time script to convert markdown property files to JSON
 * This replaces the runtime markdown parsing with build-time processing
 */

const fs = require('fs');
const path = require('path');

const apartmentsDir = path.join(__dirname, '..', 'src', 'app', 'docs', 'apartments');
const outputFile = path.join(__dirname, '..', 'src', 'lib', 'data', 'properties.json');

function parseMarkdownProperty(filePath, fileName) {
  try {
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    
    // Extract apartment ID from filename (e.g., A-101.md -> A-101)
    const apartmentId = fileName.replace('.md', '');
    const [block] = apartmentId.split('-');
    
    // Parse markdown content for property details
    const apartmentMatch = fileContent.match(/# ([A-J]-\d+)/);
    const blockMatch = fileContent.match(/\*\*Block:\*\* ([A-J])/);
    const apartMatch = fileContent.match(/\*\*Apartment:\*\* ([A-J]-\d+)/);
    const sizeM2Match = fileContent.match(/\*\*Size \(sq\. meters\):\*\* ([\d.]+)/);
    const sizeSqFtMatch = fileContent.match(/\*\*Size \(sq\. feet\):\*\* ([\d.]+)/);
    const bedroomsMatch = fileContent.match(/\*\*Bedrooms:\*\* (\d+)/);
    const pricePerM2Match = fileContent.match(/\*\*Price per sq\. meter:\*\* \$([\d.]+)/);
    const totalPriceMatch = fileContent.match(/\*\*Total Price:\*\* \$([\d.]+)/);
    const floorMatch = fileContent.match(/\*\*Floor:\*\* (\d+)/);
    const soldMatch = fileContent.match(/\*\*Sold:\*\* (Yes|No)/);
    
    // Extract values with fallbacks
    const m2 = sizeM2Match ? parseFloat(sizeM2Match[1]) : 50;
    const sqFt = sizeSqFtMatch ? parseFloat(sizeSqFtMatch[1]) : 500;
    const bedrooms = bedroomsMatch ? parseInt(bedroomsMatch[1]) : 1;
    const pricePerM2 = pricePerM2Match ? parseFloat(pricePerM2Match[1]) : 3000;
    const totalPrice = totalPriceMatch ? parseFloat(totalPriceMatch[1]) : null;
    const floor = floorMatch ? parseInt(floorMatch[1]) : 1;
    const sold = soldMatch ? soldMatch[1] === 'Yes' : (totalPrice === null); // Properties without Total_Price are SOLD
    
    
    // Determine property type and model based on bedrooms, size, and location
    const getPropertyType = () => {
      // Penthouse designation for premium ocean-facing units in blocks A & B on top floors
      if (['A', 'B'].includes(block) && floor >= 4 && 
          (apartmentId.endsWith('01') || apartmentId.endsWith('02') || 
           apartmentId.endsWith('10') || apartmentId.endsWith('11'))) {
        return 'penthouse';
      }
      
      if (m2 < 45) return 'studio';
      if (bedrooms >= 3) return '3-bedroom';
      if (bedrooms === 2) return '2-bedroom';
      return '1-bedroom';
    };
    
    // Determine specific model type for better categorization
    const getModelType = () => {
      const type = getPropertyType();
      
      switch (type) {
        case 'studio':
          return m2 <= 45 ? 'compact-studio' : 'extended-studio';
          
        case '1-bedroom':
          if (m2 >= 133) return 'luxury-1br';
          if (m2 >= 88 && isCornerUnit()) return 'corner-1br';
          if (m2 >= 59) return 'premium-1br';
          return 'standard-1br';
          
        case '2-bedroom':
          return m2 >= 114 ? 'corner-2br' : 'standard-2br';
          
        case 'penthouse':
          return m2 >= 220 ? 'premium-penthouse' : 'standard-penthouse';
          
        default:
          return undefined;
      }
    };
    
    // Determine if unit is actually a corner unit (only 4 per floor)
    const isCornerUnit = () => {
      const unitNumber = parseInt(apartmentId.split('-')[1]);
      const lastTwoDigits = unitNumber % 100;
      
      // Corner units typically end in 01, 10, 11, or similar patterns
      // This logic needs to be verified against actual floor plans
      return lastTwoDigits === 1 || lastTwoDigits === 10 || 
             (m2 > 100 && (lastTwoDigits === 11 || lastTwoDigits === 15));
    };
    
    // Determine view based on floor and block
    const getView = () => {
      // Premium blocks A and B have complex view combinations
      if (['A', 'B'].includes(block)) {
        // Top floors (4+) have full pool view and partial ocean view
        // Beach-facing units and penthouses have full ocean view
        if (floor >= 4) {
          // Beach-facing units and penthouses (01, 02, 10, 11) have full ocean view
          if (apartmentId.endsWith('01') || apartmentId.endsWith('02') || 
              apartmentId.endsWith('10') || apartmentId.endsWith('11')) {
            return 'ocean';
          }
          return 'partial-ocean'; // Other top floor units
        }
        
        // Lower floors have direct pool view and partial ocean view
        return 'pool';
      }
      
      // Other blocks follow original logic
      if (floor >= 4) return 'partial-ocean';
      if (floor >= 3) return 'partial-ocean';
      if (floor === 2) return 'pool';
      return 'garden';
    };
    
    // Generate features based on property characteristics
    const getFeatures = () => {
      const features = ['Modern Kitchen', 'Air Conditioning', 'Private Terrace'];
      
      // Premium features for blocks A and B with detailed view combinations
      if (['A', 'B'].includes(block)) {
        features.push('Premium Location', 'Beach Access');
        
        if (floor >= 4) {
          // Top floors have full pool view and partial ocean view
          features.push('Full Pool Views');
          
          // Beach-facing units and penthouses have full ocean view
          if (apartmentId.endsWith('01') || apartmentId.endsWith('02') || 
              apartmentId.endsWith('10') || apartmentId.endsWith('11')) {
            features.push('Full Ocean Views', 'Frontal Ocean Views', 'Penthouse Level');
          } else {
            features.push('Partial Ocean Views');
          }
        } else {
          // Lower floors have direct pool view and partial ocean view
          features.push('Direct Pool Views', 'Partial Ocean Views');
        }
      }
      
      if (isCornerUnit()) features.push('Corner Unit');
      if (m2 > 80) features.push('Spacious Layout');
      if (floor === 1) features.push('Ground Floor Access');
      if (floor >= 4 && !['A', 'B'].includes(block)) features.push('Elevated Position');
      if (bedrooms >= 2) features.push('Master Suite', 'Multiple Bathrooms');
      if (apartmentId.endsWith('01') || apartmentId.endsWith('10')) features.push('Premium Unit');
      
      return features;
    };
    
    // Generate images based on model type and block characteristics
    const getImages = () => {
      const modelType = getModelType();
      const propertyType = getPropertyType();
      
      // Check if model-specific images exist, fallback to current system
      const modelImagePath = `/property-models/${getModelImageFolder()}`;
      
      // For now, use existing logic but with model-aware selection
      const blockImages = {
        // Premium beachfront blocks A & B get best images
        'A': ['/Beachfront.jpg', '/pooloceanview.jpg', '/aerialview.jpg', '/beachview.jpg', '/poolpentbeachview.jpg'],
        'B': ['/pooloceanview.jpg', '/Beachfront.jpg', '/aerialview.jpg', '/poolpentbeachview.jpg', '/beachview.jpg'],
        
        // Mid-tier blocks get mixed premium/standard
        'C': ['/aerialview.jpg', '/building.jpg', '/pooloceanview.jpg', '/beavhclub.jpg'],
        'D': ['/building.jpg', '/aerialview.jpg', '/internal-yard.jpg', '/pooloceanview.jpg'],
        'E': ['/beavhclub.jpg', '/building.jpg', '/aerialview.jpg', '/beachview.jpg'],
        'F': ['/internal-yard.jpg', '/beavhclub.jpg', '/building.jpg', '/aerialview.jpg'],
        
        // Standard blocks get good variety
        'G': ['/building.jpg', '/internal-yard.jpg', '/beavhclub.jpg', '/images/pool-aerial.jpg'],
        'H': ['/beavhclub.jpg', '/building.jpg', '/internal-yard.jpg', '/images/beachfront-view.jpg'],
        'I': ['/internal-yard.jpg', '/building.jpg', '/images/pool-aerial.jpg', '/beavhclub.jpg'],
        'J': ['/building.jpg', '/images/beachfront-view.jpg', '/internal-yard.jpg', '/images/pool-aerial.jpg']
      };
      
      return blockImages[block] || ['/aerialview.jpg', '/building.jpg', '/pooloceanview.jpg', '/beachview.jpg'];
    };
    
    // Get the image folder name for the model type
    const getModelImageFolder = () => {
      const modelType = getModelType();
      if (!modelType) return 'general';
      
      const modelFolders = {
        'compact-studio': 'studios/compact-studio',
        'extended-studio': 'studios/extended-studio',
        'standard-1br': 'one-bedroom/standard-1br',
        'premium-1br': 'one-bedroom/premium-1br',
        'corner-1br': 'one-bedroom/corner-1br',
        'luxury-1br': 'one-bedroom/luxury-1br',
        'standard-2br': 'two-bedroom/standard-2br',
        'corner-2br': 'two-bedroom/corner-2br',
        'standard-penthouse': 'penthouses/standard-penthouse',
        'premium-penthouse': 'penthouses/premium-penthouse'
      };
      
      return modelFolders[modelType] || 'general';
    };
    
    // Get floor plan path based on model type or property ID
    const getFloorPlanPath = (modelType, propertyId) => {
      // Map of model types to their floor plan paths
      const floorPlanMapping = {
        'compact-studio': '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg',
        'extended-studio': '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg',
        'standard-1br': '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg',
        'premium-1br': '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg',
        'corner-1br': '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg',
        'luxury-1br': '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg',
        'standard-2br': '/images/properties/2-bedroom/condo/floor-plans/2bedroom-condo.jpg',
        'corner-2br': '/images/properties/2-bedroom/condo/floor-plans/2bedroom-condo.jpg',
        'standard-penthouse': '/images/properties/1-bedroom/penthouse/floor-plans/1bedroom-penthouse-lower-floor.jpg',
        'premium-penthouse': '/images/properties/2-bedroom/penthouse/floor-plans/2bedroom-penthouse-lower-floor.jpg',
      };
      
      // If model type is available and has a mapping, use it
      if (modelType && floorPlanMapping[modelType]) {
        return floorPlanMapping[modelType];
      }
      
      // Fallback based on property type
      const propertyType = getPropertyType();
      if (propertyType === 'studio' || propertyType === '1-bedroom') {
        return '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg';
      } else if (propertyType === '2-bedroom') {
        return '/images/properties/2-bedroom/condo/floor-plans/2bedroom-condo.jpg';
      }
      
      // Default fallback
      return '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg';
    };
    
    // Extract description from markdown content
    const getDescription = () => {
      const lines = fileContent.split('\n');
      let description = '';
      
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (line.startsWith('##') && line.includes('Experience luxury')) {
          description = line.replace('##', '').trim();
          break;
        }
      }
      
      return description || `Experience luxury living in this ${getPropertyType()} apartment in block ${block} of Ocean Paradise.`;
    };
    
    const property = {
      id: apartmentId.toLowerCase(),
      name: `Ocean Paradise ${apartmentId}`,
      type: getPropertyType(),
      modelType: getModelType(),
      price: totalPrice || 0, // 0 for sold properties without price
      size: Math.round(m2),
      floor: floor,
      block: block,
      bathrooms: bedrooms === 0 ? 1 : Math.max(1, bedrooms),
      balcony: true,
      parking: floor === 1 || m2 > 65,
      view: getView(),
      features: getFeatures(),
      images: getImages(),
      available: !sold,
      featured: apartmentId.includes('-101') || apartmentId.includes('-110') || apartmentId.includes('-201'),
      description: getDescription(),
      floorPlan: getFloorPlanPath(getModelType(), apartmentId),
      pricePerSqm: pricePerM2,
      sqFt: sqFt,
      interestedParties: 0,
      estimatedROI: parseFloat((0.008 * 12 * 100).toFixed(1)), // 0.8% monthly = 9.6% annual ROI
      cornerUnit: isCornerUnit(),
      floorPremium: floor > 1 ? (floor - 1) * 5 : 0, // 5% premium per floor above ground
      availableViews: [getView()] // Can be expanded for units with multiple view options
    };
    
    return property;
  } catch (error) {
    console.error(`Error parsing ${filePath}:`, error.message);
    return null;
  }
}

function buildPropertiesJSON() {
  console.log('🏗️  Building properties from markdown files...');
  
  if (!fs.existsSync(apartmentsDir)) {
    console.error(`❌ Directory not found: ${apartmentsDir}`);
    return;
  }
  
  const properties = [];
  let processedFiles = 0;
  
  try {
    // Read all building directories
    const buildings = fs.readdirSync(apartmentsDir);
    
    for (const building of buildings) {
      const buildingPath = path.join(apartmentsDir, building);
      const stat = fs.statSync(buildingPath);
      
      if (stat.isDirectory()) {
        console.log(`📁 Processing building ${building}...`);
        
        const files = fs.readdirSync(buildingPath);
        const mdFiles = files.filter(file => file.endsWith('.md'));
        
        for (const file of mdFiles) {
          const filePath = path.join(buildingPath, file);
          const property = parseMarkdownProperty(filePath, file);
          
          if (property) {
            properties.push(property);
            processedFiles++;
          }
        }
        
        console.log(`   ✅ ${mdFiles.length} units processed from building ${building}`);
      }
    }
    
    // Sort properties by block and apartment number
    properties.sort((a, b) => {
      if (a.block !== b.block) {
        return a.block.localeCompare(b.block);
      }
      return a.id.localeCompare(b.id);
    });
    
    // Ensure output directory exists
    const outputDir = path.dirname(outputFile);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    // Write properties to JSON file
    fs.writeFileSync(outputFile, JSON.stringify(properties, null, 2), 'utf-8');
    
    console.log(`\n🎉 Build complete!`);
    console.log(`📊 Total properties processed: ${processedFiles}`);
    console.log(`📄 Output file: ${outputFile}`);
    console.log(`📈 File size: ${Math.round(fs.statSync(outputFile).size / 1024)}KB`);
    
    // Show property breakdown
    const typeBreakdown = properties.reduce((acc, prop) => {
      acc[prop.type] = (acc[prop.type] || 0) + 1;
      return acc;
    }, {});
    
    const blockBreakdown = properties.reduce((acc, prop) => {
      acc[prop.block] = (acc[prop.block] || 0) + 1;
      return acc;
    }, {});
    
    console.log(`\n📋 Property breakdown:`);
    console.log('   By type:', typeBreakdown);
    console.log('   By block:', blockBreakdown);
    
    const available = properties.filter(p => p.available).length;
    const sold = properties.length - available;
    console.log(`   Available: ${available}, Sold: ${sold} (${Math.round((sold / properties.length) * 100)}%)`);
    
  } catch (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
  }
}

// Run the build process
if (require.main === module) {
  buildPropertiesJSON();
}

module.exports = { buildPropertiesJSON };