#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Base paths
const PUBLIC_DIR = path.join(__dirname, '../public');

// Legacy image mappings to new images
const LEGACY_MAPPINGS = {
  // Main hero/featured images
  '/Beachfront.jpg': '/images/beach-views/10_1-sunny-day-copy-copy-copy-copy.jpg',
  '/pooloceanview.jpg': '/images/amenities/pool/ocean_23-imagen.png',
  '/aerialview.jpg': '/images/aerial-views/building.jpg',
  '/beachview.jpg': '/images/beach-views/41.jpg',
  '/poolpentbeachview.jpg': '/images/amenities/pool/oc_35-imagen.png',
  '/longpoolview.jpg': '/images/amenities/pool/oc_24-imagen.png',
  '/building.jpg': '/images/buildings/building-a/building-a.png',
  '/internal-yard.jpg': '/images/aerial-views/building2.jpg',
  '/beavhclub.jpg': '/images/amenities/restaurant/exterior/restaurant-outdoor.jpg'
};

// Function to copy/update legacy image references
const updateLegacyImages = () => {
  console.log('Updating legacy image references...\n');

  Object.entries(LEGACY_MAPPINGS).forEach(([legacyPath, newPath]) => {
    const legacyFullPath = path.join(PUBLIC_DIR, legacyPath);
    const newFullPath = path.join(PUBLIC_DIR, newPath);
    
    try {
      // Check if new image exists
      if (fs.existsSync(newFullPath)) {
        // Create backup of old image if it exists
        if (fs.existsSync(legacyFullPath)) {
          const backupPath = legacyFullPath + '.backup';
          fs.copyFileSync(legacyFullPath, backupPath);
          console.log(`✓ Backed up: ${legacyPath} -> ${legacyPath}.backup`);
        }
        
        // Copy new image to legacy location
        const legacyDir = path.dirname(legacyFullPath);
        if (!fs.existsSync(legacyDir)) {
          fs.mkdirSync(legacyDir, { recursive: true });
        }
        
        fs.copyFileSync(newFullPath, legacyFullPath);
        console.log(`✓ Updated: ${legacyPath} -> ${newPath}`);
      } else {
        console.log(`✗ Source image not found: ${newPath}`);
      }
    } catch (error) {
      console.error(`✗ Failed to update ${legacyPath}: ${error.message}`);
    }
  });

  console.log('\n✅ Legacy image update complete!');
};

// Copy hero images to main directory for easy access
const copyHeroImages = () => {
  console.log('\nCopying hero images to main directory...\n');
  
  const heroMappings = {
    'hero-ocean-view.jpg': '/images/beach-views/10_1-sunny-day-copy-copy-copy-copy.jpg',
    'hero-pool-view.jpg': '/images/amenities/pool/ocean_23-imagen.png',
    'hero-aerial-view.jpg': '/images/aerial-views/building.jpg',
    'hero-beach-view.jpg': '/images/beach-views/41.jpg',
    'hero-penthouse-view.jpg': '/images/amenities/pool/oc_35-imagen.png'
  };
  
  Object.entries(heroMappings).forEach(([heroName, sourcePath]) => {
    const sourceFullPath = path.join(PUBLIC_DIR, sourcePath);
    const heroFullPath = path.join(PUBLIC_DIR, heroName);
    
    try {
      if (fs.existsSync(sourceFullPath)) {
        fs.copyFileSync(sourceFullPath, heroFullPath);
        console.log(`✓ Created hero image: ${heroName}`);
      } else {
        console.log(`✗ Source not found: ${sourcePath}`);
      }
    } catch (error) {
      console.error(`✗ Failed to create ${heroName}: ${error.message}`);
    }
  });
  
  console.log('\n✅ Hero images created!');
};

// Run the updates
updateLegacyImages();
copyHeroImages();