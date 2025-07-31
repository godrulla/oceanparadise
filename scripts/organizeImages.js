#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Base paths
const SOURCE_DIR = path.join(__dirname, '../public/new-images');
const TARGET_DIR = path.join(__dirname, '../public/images');
const VIDEOS_TARGET_DIR = path.join(__dirname, '../public/videos');

// Create directory if it doesn't exist
const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

// Copy file with new name
const copyFile = (source, target) => {
  try {
    ensureDir(path.dirname(target));
    fs.copyFileSync(source, target);
    console.log(`✓ Copied: ${path.basename(source)} -> ${target}`);
  } catch (error) {
    console.error(`✗ Failed to copy ${source}: ${error.message}`);
  }
};

// Clean filename - remove special characters and spaces
const cleanFilename = (filename) => {
  return filename
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-\.]/g, '')
    .replace(/--+/g, '-')
    .replace(/^-+|-+$/g, '');
};

// Main organization function
const organizeImages = () => {
  console.log('Starting image organization...\n');

  // 1. Organize property images
  console.log('1. Organizing property images...');
  
  // 1-bedroom condo
  const oneBedroomCondoPath = path.join(SOURCE_DIR, 'Interiors/1bedroom');
  if (fs.existsSync(oneBedroomCondoPath)) {
    const targetPath = path.join(TARGET_DIR, 'properties/1-bedroom/condo');
    
    // Copy floor plan
    const floorPlan = path.join(oneBedroomCondoPath, '1bedroom-condo-floorplan.jpg');
    if (fs.existsSync(floorPlan)) {
      copyFile(floorPlan, path.join(targetPath, 'floor-plans/1bedroom-condo-floorplan.jpg'));
    }
    
    // Copy room images
    ['Kitchen', 'Living', 'Room'].forEach(room => {
      const roomPath = path.join(oneBedroomCondoPath, room);
      if (fs.existsSync(roomPath)) {
        const roomTargetPath = path.join(targetPath, room.toLowerCase());
        const files = fs.readdirSync(roomPath);
        
        files.forEach(file => {
          if (file.includes('interior_')) {
            const cleanName = cleanFilename(file);
            copyFile(path.join(roomPath, file), path.join(roomTargetPath, cleanName));
          }
        });
      }
    });
  }

  // 1-bedroom penthouse
  const oneBedroomPenthousePath = path.join(SOURCE_DIR, 'Interiors/1BedroomPH');
  if (fs.existsSync(oneBedroomPenthousePath)) {
    const targetPath = path.join(TARGET_DIR, 'properties/1-bedroom/penthouse');
    
    // Copy floor plans
    ['1bedroom-penthouse-lower-floor.jpg', '1bedroom-penthouse-top-floor.jpg'].forEach(plan => {
      const sourcePlan = path.join(oneBedroomPenthousePath, plan);
      if (fs.existsSync(sourcePlan)) {
        copyFile(sourcePlan, path.join(targetPath, 'floor-plans', plan));
      }
    });
    
    // Copy room images
    ['Kitchen', 'Living', 'Room'].forEach(room => {
      const roomPath = path.join(oneBedroomPenthousePath, room);
      if (fs.existsSync(roomPath)) {
        const roomTargetPath = path.join(targetPath, room.toLowerCase());
        const files = fs.readdirSync(roomPath);
        
        files.forEach(file => {
          if (file.includes('interior_')) {
            const cleanName = cleanFilename(file);
            copyFile(path.join(roomPath, file), path.join(roomTargetPath, cleanName));
          }
        });
      }
    });
  }

  // 2-bedroom condo
  const twoBedroomCondoPath = path.join(SOURCE_DIR, 'Interiors/2bedroom');
  if (fs.existsSync(twoBedroomCondoPath)) {
    const targetPath = path.join(TARGET_DIR, 'properties/2-bedroom/condo');
    
    // Copy floor plan
    const floorPlan = path.join(twoBedroomCondoPath, '2bedroom-condo.jpg');
    if (fs.existsSync(floorPlan)) {
      copyFile(floorPlan, path.join(targetPath, 'floor-plans/2bedroom-condo.jpg'));
    }
    
    // Copy room images
    ['Kitchen', 'Living', 'Room'].forEach(room => {
      const roomPath = path.join(twoBedroomCondoPath, room);
      if (fs.existsSync(roomPath)) {
        const roomTargetPath = path.join(targetPath, room.toLowerCase());
        const files = fs.readdirSync(roomPath);
        
        files.forEach(file => {
          if (file.includes('interior_')) {
            const cleanName = cleanFilename(file);
            copyFile(path.join(roomPath, file), path.join(roomTargetPath, cleanName));
          }
        });
      }
    });
  }

  // 2-bedroom penthouse
  const twoBedroomPenthousePath = path.join(SOURCE_DIR, 'Interiors/2bedroomPH');
  if (fs.existsSync(twoBedroomPenthousePath)) {
    const targetPath = path.join(TARGET_DIR, 'properties/2-bedroom/penthouse');
    
    // Copy floor plans
    ['2bedroom-penthouse-lower-floor.jpg', '2bedroom-penthouse-top-floor.jpg'].forEach(plan => {
      const sourcePlan = path.join(twoBedroomPenthousePath, plan);
      if (fs.existsSync(sourcePlan)) {
        copyFile(sourcePlan, path.join(targetPath, 'floor-plans', plan));
      }
    });
    
    // Copy room images
    ['Kitchen', 'Living', 'Room'].forEach(room => {
      const roomPath = path.join(twoBedroomPenthousePath, room);
      if (fs.existsSync(roomPath)) {
        const roomTargetPath = path.join(targetPath, room.toLowerCase());
        const files = fs.readdirSync(roomPath);
        
        files.forEach(file => {
          if (file.includes('interior_')) {
            const cleanName = cleanFilename(file);
            copyFile(path.join(roomPath, file), path.join(roomTargetPath, cleanName));
          }
        });
      }
    });
  }

  // 2. Organize building images
  console.log('\n2. Organizing building images...');
  const buildingsPath = path.join(SOURCE_DIR, 'buildings');
  if (fs.existsSync(buildingsPath)) {
    const buildingDirs = fs.readdirSync(buildingsPath).filter(f => 
      fs.statSync(path.join(buildingsPath, f)).isDirectory() && f.startsWith('building-')
    );
    
    buildingDirs.forEach(buildingDir => {
      const sourcePath = path.join(buildingsPath, buildingDir);
      const targetPath = path.join(TARGET_DIR, 'buildings', buildingDir);
      
      const files = fs.readdirSync(sourcePath);
      files.forEach(file => {
        if (file.endsWith('.png') || file.endsWith('.jpg') || file.endsWith('.bmp')) {
          const cleanName = cleanFilename(file);
          copyFile(path.join(sourcePath, file), path.join(targetPath, cleanName));
        }
      });
    });
  }

  // 3. Organize amenity images
  console.log('\n3. Organizing amenity images...');
  
  // Restaurant
  const restaurantPath = path.join(SOURCE_DIR, 'Restaurant');
  if (fs.existsSync(restaurantPath)) {
    ['interior', 'exterior'].forEach(subdir => {
      const subdirPath = path.join(restaurantPath, subdir);
      if (fs.existsSync(subdirPath)) {
        const targetPath = path.join(TARGET_DIR, 'amenities/restaurant', subdir);
        const files = fs.readdirSync(subdirPath);
        
        files.forEach(file => {
          if (file.endsWith('.jpg') || file.endsWith('.png') || file.endsWith('.bmp')) {
            const cleanName = cleanFilename(file);
            copyFile(path.join(subdirPath, file), path.join(targetPath, cleanName));
          }
        });
      }
    });
  }

  // Gym
  const gymPath = path.join(SOURCE_DIR, 'Gym');
  if (fs.existsSync(gymPath)) {
    const targetPath = path.join(TARGET_DIR, 'amenities/gym');
    const files = fs.readdirSync(gymPath);
    
    files.forEach(file => {
      if (file.endsWith('.jpg') || file.endsWith('.bmp')) {
        const cleanName = cleanFilename(file);
        copyFile(path.join(gymPath, file), path.join(targetPath, cleanName));
      }
    });
  }

  // Sports facilities
  const sportsPath = path.join(SOURCE_DIR, 'sports-facilities');
  if (fs.existsSync(sportsPath)) {
    const targetPath = path.join(TARGET_DIR, 'amenities/sports');
    const files = fs.readdirSync(sportsPath);
    
    files.forEach(file => {
      if (file.endsWith('.png')) {
        const cleanName = cleanFilename(file);
        copyFile(path.join(sportsPath, file), path.join(targetPath, cleanName));
      }
    });
  }

  // Pool
  const poolPath = path.join(SOURCE_DIR, 'central-pool');
  if (fs.existsSync(poolPath)) {
    const targetPath = path.join(TARGET_DIR, 'amenities/pool');
    const files = fs.readdirSync(poolPath);
    
    files.forEach(file => {
      if (file.endsWith('.png')) {
        const cleanName = cleanFilename(file);
        copyFile(path.join(poolPath, file), path.join(targetPath, cleanName));
      }
    });
  }

  // Kids area
  const kidsPath = path.join(SOURCE_DIR, 'Kids-play-area');
  if (fs.existsSync(kidsPath)) {
    const targetPath = path.join(TARGET_DIR, 'amenities/kids');
    const files = fs.readdirSync(kidsPath);
    
    files.forEach(file => {
      if (file.endsWith('.jpg')) {
        const cleanName = cleanFilename(file);
        copyFile(path.join(kidsPath, file), path.join(targetPath, cleanName));
      }
    });
  }

  // Reception
  const receptionPath = path.join(SOURCE_DIR, 'reception');
  if (fs.existsSync(receptionPath)) {
    ['interior', 'exterior'].forEach(subdir => {
      const subdirPath = path.join(receptionPath, subdir);
      if (fs.existsSync(subdirPath)) {
        const targetPath = path.join(TARGET_DIR, 'amenities/reception', subdir);
        const files = fs.readdirSync(subdirPath);
        
        files.forEach(file => {
          if (file.endsWith('.jpg') || file.endsWith('.png') || file.endsWith('.bmp')) {
            const cleanName = cleanFilename(file);
            copyFile(path.join(subdirPath, file), path.join(targetPath, cleanName));
          }
        });
      }
    });
  }

  // 4. Organize aerial views
  console.log('\n4. Organizing aerial views...');
  const aerialPath = path.join(SOURCE_DIR, 'Aerial-views');
  if (fs.existsSync(aerialPath)) {
    const targetPath = path.join(TARGET_DIR, 'aerial-views');
    const files = fs.readdirSync(aerialPath);
    
    files.forEach(file => {
      if (file.endsWith('.jpg') || file.endsWith('.png')) {
        const cleanName = cleanFilename(file);
        copyFile(path.join(aerialPath, file), path.join(targetPath, cleanName));
      }
    });
  }

  // 5. Organize beach views
  console.log('\n5. Organizing beach views...');
  const beachPath = path.join(SOURCE_DIR, 'beach-view');
  if (fs.existsSync(beachPath)) {
    const targetPath = path.join(TARGET_DIR, 'beach-views');
    const files = fs.readdirSync(beachPath);
    
    files.forEach(file => {
      if (file.endsWith('.jpg') || file.endsWith('.png') || file.endsWith('.bmp')) {
        const cleanName = cleanFilename(file);
        copyFile(path.join(beachPath, file), path.join(targetPath, cleanName));
      }
    });
  }

  // 6. Organize videos
  console.log('\n6. Organizing videos...');
  const videosPath = path.join(SOURCE_DIR, 'videosn');
  if (fs.existsSync(videosPath)) {
    const files = fs.readdirSync(videosPath);
    
    files.forEach(file => {
      if (file.endsWith('.mp4')) {
        const cleanName = cleanFilename(file);
        copyFile(path.join(videosPath, file), path.join(VIDEOS_TARGET_DIR, cleanName));
      }
    });
  }

  console.log('\n✅ Image organization complete!');
};

// Run the organization
organizeImages();