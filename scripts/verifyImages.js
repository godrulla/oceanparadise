#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Base paths
const PUBLIC_DIR = path.join(__dirname, '../public');

// Function to check if images exist
const verifyImages = () => {
  console.log('🔍 Verifying image organization...\n');
  
  const categories = [
    { name: 'Property Images - 1BR Condo', path: 'images/properties/1-bedroom/condo/living' },
    { name: 'Property Images - 2BR Condo', path: 'images/properties/2-bedroom/condo/living' },
    { name: 'Property Images - 1BR Penthouse', path: 'images/properties/1-bedroom/penthouse/living' },
    { name: 'Property Images - 2BR Penthouse', path: 'images/properties/2-bedroom/penthouse/living' },
    { name: 'Building Views - A', path: 'images/buildings/building-a' },
    { name: 'Building Views - B', path: 'images/buildings/building-b' },
    { name: 'Amenities - Restaurant', path: 'images/amenities/restaurant/interior' },
    { name: 'Amenities - Gym', path: 'images/amenities/gym' },
    { name: 'Amenities - Pool', path: 'images/amenities/pool' },
    { name: 'Amenities - Sports', path: 'images/amenities/sports' },
    { name: 'Aerial Views', path: 'images/aerial-views' },
    { name: 'Beach Views', path: 'images/beach-views' },
    { name: 'Videos', path: 'videos' }
  ];
  
  let totalFiles = 0;
  let totalSize = 0;
  
  categories.forEach(category => {
    const fullPath = path.join(PUBLIC_DIR, category.path);
    
    if (fs.existsSync(fullPath)) {
      const files = fs.readdirSync(fullPath);
      const imageFiles = files.filter(file => 
        /\.(jpg|jpeg|png|bmp|mp4)$/i.test(file)
      );
      
      let categorySize = 0;
      imageFiles.forEach(file => {
        const filePath = path.join(fullPath, file);
        const stats = fs.statSync(filePath);
        categorySize += stats.size;
      });
      
      totalFiles += imageFiles.length;
      totalSize += categorySize;
      
      console.log(`✅ ${category.name}: ${imageFiles.length} files (${(categorySize / 1024 / 1024).toFixed(1)} MB)`);
    } else {
      console.log(`❌ ${category.name}: Directory not found`);
    }
  });
  
  console.log(`\n📊 Summary:`);
  console.log(`   Total files: ${totalFiles}`);
  console.log(`   Total size: ${(totalSize / 1024 / 1024).toFixed(1)} MB`);
  
  // Check some specific key images
  console.log(`\n🎯 Key Image Verification:`);
  
  const keyImages = [
    'images/properties/1-bedroom/condo/living/interior_14-photo.jpg',
    'images/properties/2-bedroom/condo/kitchen/interior_16-photo.jpg',
    'images/buildings/building-a/building-a.png',
    'images/amenities/restaurant/interior/restdining.jpg',
    'images/amenities/gym/15_57-imagen.jpg',
    'images/amenities/pool/ocean_23-imagen.png',
    'videos/beach-penthouse.mp4',
    'hero-ocean-view.jpg'
  ];
  
  keyImages.forEach(imagePath => {
    const fullPath = path.join(PUBLIC_DIR, imagePath);
    if (fs.existsSync(fullPath)) {
      const stats = fs.statSync(fullPath);
      console.log(`   ✅ ${imagePath} (${(stats.size / 1024).toFixed(0)} KB)`);
    } else {
      console.log(`   ❌ ${imagePath} - Missing`);
    }
  });
  
  console.log('\n✨ Image verification complete!');
};

// Check for potential issues
const checkForIssues = () => {
  console.log('\n🔧 Checking for potential issues...\n');
  
  // Check for very large files
  const checkLargeFiles = (dir, maxSizeMB = 5) => {
    if (!fs.existsSync(dir)) return;
    
    const files = fs.readdirSync(dir, { withFileTypes: true });
    files.forEach(file => {
      if (file.isFile()) {
        const filePath = path.join(dir, file.name);
        const stats = fs.statSync(filePath);
        const sizeMB = stats.size / 1024 / 1024;
        
        if (sizeMB > maxSizeMB) {
          console.log(`⚠️  Large file: ${filePath.replace(PUBLIC_DIR, '')} (${sizeMB.toFixed(1)} MB)`);
        }
      } else if (file.isDirectory()) {
        checkLargeFiles(path.join(dir, file.name), maxSizeMB);
      }
    });
  };
  
  checkLargeFiles(path.join(PUBLIC_DIR, 'images'), 3);
  checkLargeFiles(path.join(PUBLIC_DIR, 'videos'), 50);
  
  console.log('✅ Issue check complete!');
};

// Run verification
verifyImages();
checkForIssues();