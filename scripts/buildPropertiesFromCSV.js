#!/usr/bin/env node

/**
 * Build properties directly from CSV data
 * This script replaces the markdown-based property generation with direct CSV processing
 */

const fs = require('fs');
const path = require('path');

const csvPath = path.join(__dirname, '../public/property_inventory.csv');
const outputFile = path.join(__dirname, '../src/lib/data/properties.json');

function parseCSV(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const rows = content.trim().split('\n');
  const headers = rows[0].split(',');
  
  return rows.slice(1).map(row => {
    const values = row.split(',');
    return headers.reduce((obj, header, index) => {
      obj[header.trim()] = values[index] ? values[index].trim() : '';
      return obj;
    }, {});
  });
}

function parseCSVProperty(csvRow) {
  try {
    // Extract values from CSV
    const apartmentId = csvRow.Apartment;
    const block = csvRow.Bloque;
    const m2 = parseFloat(csvRow.m2) || 50;
    const sqFt = parseFloat(csvRow.sq_ft) || Math.round(m2 * 10.764);
    const bedrooms = parseInt(csvRow.Bedrooms) || 1;
    const pricePerM2 = parseFloat(csvRow.Price_per_m2) || 3000;
    const totalPrice = csvRow.Total_Price ? parseFloat(csvRow.Total_Price) : null;
    const floor = parseInt(csvRow.Floor) || 1;
    
    // FIXED: Property is SOLD if Total_Price is empty OR Sold = "Yes"
    const sold = !csvRow.Total_Price || csvRow.Total_Price === '' || csvRow.Sold === 'Yes';
    const featured = csvRow.Featured === 'Yes';
    
    // Determine property type and model based on bedrooms, size, and location
    const getPropertyType = () => {
      // Penthouse designation for premium ocean-facing units in blocks A & B on top floors
      if (['A', 'B'].includes(block) && floor >= 4 && 
          (apartmentId.endsWith('01') || apartmentId.endsWith('02') || 
           apartmentId.endsWith('10') || apartmentId.endsWith('11'))) {
        return 'penthouse';
      }
      
      // Use bedroom count as primary indicator, then size as secondary
      if (bedrooms >= 3) return '3-bedroom';
      if (bedrooms === 2) return '2-bedroom';
      if (bedrooms === 1) return '1-bedroom';
      // Only classify as studio if 0 bedrooms OR very small size with no bedroom info
      if (bedrooms === 0 || (m2 < 40 && bedrooms < 1)) return 'studio';
      return '1-bedroom'; // Default to 1-bedroom for unclear cases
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
      return lastTwoDigits === 1 || lastTwoDigits === 10 || 
             (m2 > 100 && (lastTwoDigits === 11 || lastTwoDigits === 15));
    };
    
    // Determine view based on building location and floor
    const getView = () => {
      // Buildings A & B: All have ocean view (frontal or partial) and pool view
      if (['A', 'B'].includes(block)) {
        if (floor >= 4) {
          // Top floor units have full frontal ocean view
          if (apartmentId.endsWith('01') || apartmentId.endsWith('02') || 
              apartmentId.endsWith('10') || apartmentId.endsWith('11')) {
            return 'ocean';
          }
          return 'partial-ocean'; // Other top floor units have partial ocean view
        }
        // Lower floors have partial ocean view (all in A&B have some ocean view)
        return 'partial-ocean';
      }
      
      // Buildings C, F, H and part of G: Pool views
      if (['C', 'F', 'H'].includes(block)) {
        return 'pool';
      }
      
      // Building G: Mixed pool views (part of G has pool views)
      if (block === 'G') {
        // Front section of G has pool view, back section has garden view
        const unitNumber = parseInt(apartmentId.split('-')[1]);
        const lastTwoDigits = unitNumber % 100;
        return lastTwoDigits <= 6 ? 'pool' : 'garden';
      }
      
      // Buildings J, I, E, D: Garden views
      if (['J', 'I', 'E', 'D'].includes(block)) {
        return 'garden';
      }
      
      // Default fallback
      return 'garden';
    };
    
    // Generate features based on property characteristics and building location
    const getFeatures = () => {
      const features = ['Modern Kitchen', 'Air Conditioning', 'Private Terrace'];
      
      // Buildings A & B: Premium beachfront with ocean and pool views
      if (['A', 'B'].includes(block)) {
        features.push('Premium Beachfront Location', 'Direct Beach Access', 'Pool Views');
        
        if (floor >= 4) {
          if (apartmentId.endsWith('01') || apartmentId.endsWith('02') || 
              apartmentId.endsWith('10') || apartmentId.endsWith('11')) {
            features.push('Frontal Ocean Views', 'Full Ocean Views', 'Penthouse Level');
          } else {
            features.push('Partial Ocean Views', 'Elevated Ocean Position');
          }
        } else {
          features.push('Partial Ocean Views', 'Close to Beach');
        }
      }
      
      // Buildings C, F, H: Pool view buildings
      else if (['C', 'F', 'H'].includes(block)) {
        features.push('Direct Pool Views', 'Pool Area Access', 'Resort-Style Living');
        if (floor >= 3) features.push('Elevated Pool Views');
      }
      
      // Building G: Mixed views
      else if (block === 'G') {
        const unitNumber = parseInt(apartmentId.split('-')[1]);
        const lastTwoDigits = unitNumber % 100;
        if (lastTwoDigits <= 6) {
          features.push('Pool Views', 'Pool Area Access');
        } else {
          features.push('Garden Views', 'Tropical Landscaping', 'Quiet Location');
        }
      }
      
      // Buildings J, I, E, D: Garden view buildings
      else if (['J', 'I', 'E', 'D'].includes(block)) {
        features.push('Garden Views', 'Tropical Landscaping', 'Private Quiet Setting', 'Lush Greenery');
        if (floor >= 3) features.push('Elevated Garden Views');
      }
      
      // Universal features based on unit characteristics
      if (isCornerUnit()) features.push('Corner Unit', 'Multiple Exposures');
      if (m2 > 80) features.push('Spacious Layout');
      if (floor === 1) features.push('Ground Floor Access', 'Easy Beach Access');
      if (floor >= 4) features.push('Top Floor Location', 'Elevated Position');
      if (bedrooms >= 2) features.push('Master Suite', 'Multiple Bathrooms');
      if (apartmentId.endsWith('01') || apartmentId.endsWith('10')) features.push('Premium Unit Number');
      
      return features;
    };
    
    // Generate detailed description based on building location and views
    const getDetailedDescription = () => {
      const baseType = propertyType.replace('-', ' ');
      const view = getView();
      
      // Building-specific descriptions
      if (['A', 'B'].includes(block)) {
        if (view === 'ocean') {
          return `Experience unparalleled luxury in this ${baseType} with stunning frontal ocean views and direct pool access. Located in the premium beachfront Building ${block}, this residence offers the best of both worlds with panoramic Caribbean views and resort-style pool amenities right at your doorstep.`;
        } else {
          return `Discover luxury beachfront living in this ${baseType} with partial ocean views and full pool views. Building ${block}'s prime location ensures all residents enjoy both ocean vistas and direct access to the resort's infinity pools and beach club facilities.`;
        }
      }
      
      if (['C', 'F', 'H'].includes(block) || (block === 'G' && view === 'pool')) {
        return `Embrace resort-style living in this ${baseType} with direct pool views from your private terrace. Building ${block} offers the perfect balance of tranquility and convenience, with stunning views of the infinity pools and easy access to all Ocean Paradise amenities.`;
      }
      
      if (['J', 'I', 'E', 'D'].includes(block) || (block === 'G' && view === 'garden')) {
        return `Enjoy peaceful luxury in this ${baseType} surrounded by lush tropical gardens and landscaping. Building ${block} provides a serene retreat with beautiful garden views, offering privacy and tranquility while remaining just steps away from the beach and resort facilities.`;
      }
      
      // Fallback description
      return `Experience luxury living in this beautiful ${baseType} in Building ${block} of Ocean Paradise, featuring ${view.replace('-', ' ')} views and premium amenities.`;
    };
    
    // Get all available views for the property (buildings A & B have multiple views)
    const getAvailableViews = () => {
      // Buildings A & B have both ocean and pool views
      if (['A', 'B'].includes(block)) {
        const primaryView = getView();
        if (primaryView === 'ocean') {
          return ['ocean', 'pool']; // Frontal ocean view units also have pool view
        } else {
          return ['partial-ocean', 'pool']; // Partial ocean view units also have pool view
        }
      }
      
      // Other buildings have single primary view
      return [getView()];
    };
    
    // Generate images based on model type and block characteristics
    const getImages = () => {
      // Premium beachfront blocks A & B get best images
      const blockImages = {
        'A': ['/Beachfront.jpg', '/pooloceanview.jpg', '/aerialview.jpg', '/beachview.jpg', '/poolpentbeachview.jpg'],
        'B': ['/pooloceanview.jpg', '/Beachfront.jpg', '/aerialview.jpg', '/poolpentbeachview.jpg', '/beachview.jpg'],
        'C': ['/aerialview.jpg', '/building.jpg', '/pooloceanview.jpg', '/beachclub.jpg'],
        'D': ['/building.jpg', '/aerialview.jpg', '/internal-yard.jpg', '/pooloceanview.jpg'],
        'E': ['/beachclub.jpg', '/building.jpg', '/aerialview.jpg', '/beachview.jpg'],
        'F': ['/internal-yard.jpg', '/beachclub.jpg', '/building.jpg', '/aerialview.jpg'],
        'G': ['/building.jpg', '/internal-yard.jpg', '/beachclub.jpg', '/images/pool-aerial.jpg'],
        'H': ['/beachclub.jpg', '/building.jpg', '/internal-yard.jpg', '/images/beachfront-view.jpg'],
        'I': ['/internal-yard.jpg', '/building.jpg', '/images/pool-aerial.jpg', '/beachclub.jpg'],
        'J': ['/building.jpg', '/images/beachfront-view.jpg', '/internal-yard.jpg', '/images/pool-aerial.jpg']
      };
      
      return blockImages[block] || ['/aerialview.jpg', '/building.jpg', '/pooloceanview.jpg', '/beachview.jpg'];
    };
    
    // Get floor plan path(s) based on model type - penthouses get both floors
    const getFloorPlanPath = (modelType) => {
      const floorPlanMapping = {
        'compact-studio': '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg',
        'extended-studio': '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg',
        'standard-1br': '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg',
        'premium-1br': '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg',
        'corner-1br': '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg',
        'luxury-1br': '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg',
        'standard-2br': '/images/properties/2-bedroom/condo/floor-plans/2bedroom-condo.jpg',
        'corner-2br': '/images/properties/2-bedroom/condo/floor-plans/2bedroom-condo.jpg',
        // FIXED: Penthouses now return BOTH floor plans (lower and upper)
        'standard-penthouse': [
          '/images/properties/1-bedroom/penthouse/floor-plans/1bedroom-penthouse-lower-floor.jpg',
          '/images/properties/1-bedroom/penthouse/floor-plans/1bedroom-penthouse-top-floor.jpg'
        ],
        'premium-penthouse': [
          '/images/properties/2-bedroom/penthouse/floor-plans/2bedroom-penthouse-lower-floor.jpg',
          '/images/properties/2-bedroom/penthouse/floor-plans/2bedroom-penthouse-top-floor.jpg'
        ],
      };
      
      return floorPlanMapping[modelType] || '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg';
    };
    
    const propertyType = getPropertyType();
    const modelType = getModelType();
    
    const property = {
      id: apartmentId.toLowerCase(),
      name: `Ocean Paradise ${apartmentId}`,
      type: propertyType,
      modelType: modelType,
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
      featured: featured,
      description: getDetailedDescription(),
      floorPlan: getFloorPlanPath(modelType),
      pricePerSqm: pricePerM2,
      sqFt: sqFt,
      interestedParties: 0,
      estimatedROI: parseFloat((0.008 * 12 * 100).toFixed(1)), // 0.8% monthly = 9.6% annual ROI
      cornerUnit: isCornerUnit(),
      floorPremium: floor > 1 ? (floor - 1) * 5 : 0, // 5% premium per floor above ground
      availableViews: getAvailableViews() // Multiple views for premium buildings
    };
    
    return property;
  } catch (error) {
    console.error(`Error parsing CSV row for ${csvRow.Apartment}:`, error.message);
    return null;
  }
}

function buildPropertiesFromCSV() {
  console.log('🏗️  Building properties from CSV file...');
  
  if (!fs.existsSync(csvPath)) {
    console.error(`❌ CSV file not found: ${csvPath}`);
    process.exit(1);
  }
  
  const csvData = parseCSV(csvPath);
  const properties = [];
  let processedCount = 0;
  let skippedCount = 0;
  
  try {
    for (const row of csvData) {
      if (!row.Bloque || !row.Apartment) {
        skippedCount++;
        continue;
      }
      
      const property = parseCSVProperty(row);
      if (property) {
        properties.push(property);
        processedCount++;
      } else {
        skippedCount++;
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
    console.log(`📊 Total properties processed: ${processedCount}`);
    console.log(`⚠️  Skipped: ${skippedCount}`);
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
    
    const soldBreakdown = properties.reduce((acc, prop) => {
      acc[prop.available ? 'available' : 'sold'] = (acc[prop.available ? 'available' : 'sold'] || 0) + 1;
      return acc;
    }, {});
    
    console.log(`\n📋 Property breakdown:`);
    console.log('   By type:', typeBreakdown);
    console.log('   By block:', blockBreakdown);
    console.log('   By status:', soldBreakdown);
    
    const available = properties.filter(p => p.available).length;
    const sold = properties.length - available;
    console.log(`   Available: ${available}, Sold: ${sold} (${Math.round((sold / properties.length) * 100)}%)`);
    
    // Verify sold logic is working correctly
    const csvSoldCount = csvData.filter(row => !row.Total_Price || row.Total_Price === '' || row.Sold === 'Yes').length;
    console.log(`\n✅ CSV logic verification:`);
    console.log(`   Properties marked sold in script: ${sold}`);
    console.log(`   Properties that should be sold per CSV rules: ${csvSoldCount}`);
    console.log(`   Logic is ${sold === csvSoldCount ? 'CORRECT' : 'INCORRECT'}`);
    
  } catch (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
  }
}

// Run the build process
if (require.main === module) {
  buildPropertiesFromCSV();
}

module.exports = { buildPropertiesFromCSV };