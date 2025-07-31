#!/usr/bin/env node

/**
 * Test script to verify featured properties selection and randomized thumbnails
 */

const fs = require('fs');
const path = require('path');

// Load the generated properties data
const propertiesPath = path.join(__dirname, '../src/lib/data/properties.json');
const properties = JSON.parse(fs.readFileSync(propertiesPath, 'utf-8'));

// Simulate the featured property selection logic
const getFeaturedProperties = () => {
  const allProperties = properties;
  
  // Check for explicitly featured properties first
  const explicitlyFeatured = allProperties.filter(property => property.featured);
  
  if (explicitlyFeatured.length >= 6) {
    return explicitlyFeatured.slice(0, 6);
  }
  
  // Auto-select featured properties
  const available = allProperties.filter(property => property.available);
  const featured = [];
  
  // Priority 1: Get one penthouse if available
  const penthouses = available.filter(p => p.type === 'penthouse');
  if (penthouses.length > 0) {
    featured.push(penthouses[0]);
  }
  
  // Priority 2: Get premium properties from blocks A & B (beachfront)
  const beachfront = available.filter(p => 
    (p.block === 'A' || p.block === 'B') && 
    !featured.includes(p) &&
    (p.view === 'ocean' || p.view === 'partial-ocean')
  );
  if (beachfront.length > 0) {
    featured.push(...beachfront.slice(0, 2));
  }
  
  // Priority 3: Get corner units with good views
  const cornerUnits = available.filter(p => 
    p.cornerUnit && 
    !featured.includes(p) &&
    p.price > 0
  );
  if (cornerUnits.length > 0) {
    featured.push(cornerUnits[0]);
  }
  
  // Priority 4: Fill remaining with diverse property types
  const remaining = available.filter(p => !featured.includes(p) && p.price > 0);
  const typesSeen = new Set(featured.map(p => p.type));
  
  for (const property of remaining) {
    if (featured.length >= 6) break;
    
    if (!typesSeen.has(property.type)) {
      featured.push(property);
      typesSeen.add(property.type);
    }
  }
  
  // Fill any remaining slots
  if (featured.length < 6) {
    const remaining2 = available
      .filter(p => !featured.includes(p) && p.price > 0)
      .sort((a, b) => b.price - a.price);
    
    featured.push(...remaining2.slice(0, 6 - featured.length));
  }
  
  return featured.slice(0, 6);
};

// Simulate thumbnail randomization
const getRandomizedThumbnail = (property) => {
  // Create basic image set for testing
  const baseImages = [
    '/images/buildings/building-' + property.block.toLowerCase() + '/building-' + property.block.toLowerCase() + '.png',
    '/images/properties/1-bedroom/condo/living/interior_14-photo.jpg',
    '/images/properties/1-bedroom/condo/kitchen/interior_16-photo.jpg',
    '/images/properties/1-bedroom/condo/room/interior_44-imagen.jpg',
    '/images/beach-views/10_1-sunny-day-copy-copy-copy-copy.jpg',
    '/images/amenities/pool/ocean_23-imagen.png'
  ];
  
  // Hash property ID for deterministic randomization
  const propertyIdHash = property.id.split('').reduce((hash, char) => {
    return hash + char.charCodeAt(0);
  }, 0);
  
  // Skip first image (building reference) for thumbnails
  const availableImages = baseImages.slice(1);
  const selectedIndex = propertyIdHash % availableImages.length;
  
  return availableImages[selectedIndex];
};

console.log('🏠 Testing Featured Properties & Randomized Thumbnails...\n');

// Test featured properties selection
const featuredProperties = getFeaturedProperties();

console.log('📊 Featured Properties Selection:');
console.log(`   Total featured properties: ${featuredProperties.length}`);
console.log('');

featuredProperties.forEach((property, index) => {
  const thumbnail = getRandomizedThumbnail(property);
  console.log(`${index + 1}. ${property.id} (${property.name})`);
  console.log(`   Type: ${property.type} | Block: ${property.block} | View: ${property.view}`);
  console.log(`   Price: $${property.price.toLocaleString()} | Available: ${property.available ? 'Yes' : 'No'}`);
  console.log(`   Corner Unit: ${property.cornerUnit ? 'Yes' : 'No'}`);
  console.log(`   Thumbnail: ${thumbnail}`);
  console.log('');
});

// Test diversity
const typeDistribution = featuredProperties.reduce((acc, prop) => {
  acc[prop.type] = (acc[prop.type] || 0) + 1;
  return acc;
}, {});

const blockDistribution = featuredProperties.reduce((acc, prop) => {
  acc[prop.block] = (acc[prop.block] || 0) + 1;
  return acc;
}, {});

console.log('🎯 Diversity Analysis:');
console.log('   Property Types:', typeDistribution);
console.log('   Building Blocks:', blockDistribution);

// Test thumbnail consistency
console.log('\n🖼️  Thumbnail Consistency Test:');
const testProperty = featuredProperties[0];
const thumb1 = getRandomizedThumbnail(testProperty);
const thumb2 = getRandomizedThumbnail(testProperty);
const thumb3 = getRandomizedThumbnail(testProperty);

console.log(`   Same property (${testProperty.id}) thumbnails:`);
console.log(`   1st call: ${thumb1}`);
console.log(`   2nd call: ${thumb2}`);
console.log(`   3rd call: ${thumb3}`);
console.log(`   Consistent: ${thumb1 === thumb2 && thumb2 === thumb3 ? '✅ Yes' : '❌ No'}`);

console.log('\n✨ Featured Properties & Randomized Thumbnails Ready!');
console.log('📝 Key Features:');
console.log('   • Auto-selects 6 diverse featured properties');
console.log('   • Prioritizes penthouses and beachfront units');
console.log('   • Includes variety of property types and blocks');
console.log('   • Deterministic randomized thumbnails (no flickering)');
console.log('   • Skips building reference images for variety');