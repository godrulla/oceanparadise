import { Property } from '@/lib/data/properties';

/**
 * Comprehensive Image mapping utility for Ocean Paradise properties
 * Creates rich galleries with 10+ images per condo including:
 * - Building reference with arrow indicators
 * - Interior images by type (living, kitchen, room)
 * - Exterior building views
 * - View-specific images (ocean, pool, garden)
 * - Floor plans specific to each property
 */

// Map model types to property image paths and specifications
const MODEL_IMAGE_MAP: Record<string, { 
  type: '1-bedroom' | '2-bedroom'; 
  subtype: 'condo' | 'penthouse';
  floorCount?: number;
}> = {
  // Studios use 1-bedroom condo images
  'compact-studio': { type: '1-bedroom', subtype: 'condo' },
  'extended-studio': { type: '1-bedroom', subtype: 'condo' },
  
  // 1-bedroom variations
  'standard-1br': { type: '1-bedroom', subtype: 'condo' },
  'premium-1br': { type: '1-bedroom', subtype: 'condo' },
  'corner-1br': { type: '1-bedroom', subtype: 'condo' },
  'luxury-1br': { type: '1-bedroom', subtype: 'condo' },
  
  // 2-bedroom variations
  'standard-2br': { type: '2-bedroom', subtype: 'condo' },
  'corner-2br': { type: '2-bedroom', subtype: 'condo' },
  
  // Penthouses
  'standard-penthouse': { type: '1-bedroom', subtype: 'penthouse', floorCount: 2 },
  'premium-penthouse': { type: '2-bedroom', subtype: 'penthouse', floorCount: 2 }
};

// Building image availability map
const BUILDING_IMAGES: Record<string, string[]> = {
  'a': [
    '/images/buildings/building-a/building-a.png', // Main building reference
    '/images/buildings/building-a/1_1-sunny-day-copy-2.jpg',
    '/images/buildings/building-a/1_1-sunny-day-copy-copy-copy-copy.jpg',
    '/images/buildings/building-a/1_3-morning-on-vacation.jpg',
    '/images/buildings/building-a/a-1_1-sunny-day-copy-2.jpg',
    '/images/buildings/building-a/oc_1-sunny-day-copy-2.jpg',
    '/images/buildings/building-a/oc_36-imagen.jpg',
    '/images/buildings/building-a/ocean_1-sunny-day-copy-2.jpg'
  ],
  'b': [
    '/images/buildings/building-b/building-b.png', // Main building reference
    '/images/buildings/building-b/1_2-cloudy-day.jpg',
    '/images/buildings/building-b/1_3-morning-on-vacation-copy.jpg',
    '/images/buildings/building-b/15_37-imagen.jpg',
    '/images/buildings/building-b/oc_37-imagen.jpg',
    '/images/buildings/building-b/oc_38-imagen.jpg'
  ],
  'c': ['/images/buildings/building-c/building-c.png'],
  'd': ['/images/buildings/building-d/building-d.png'],
  'e': [
    '/images/buildings/building-e/building-e.png',
    '/images/buildings/building-e/v_1-sunny-day-copy.jpg',
    '/images/buildings/building-e/4_27-imagen.jpg'
  ],
  'f': ['/images/buildings/building-f/building-f.png'],
  'g': ['/images/buildings/building-g/building-g.png'],
  'h': ['/images/buildings/building-h/building-h.png'],
  'i': ['/images/buildings/building-i/building-i.png'],
  'j': ['/images/buildings/building-j/building-j.png']
};

/**
 * Main function to get comprehensive property images
 * Ensures at least 10 images per property
 */
export const getPropertyImages = (property: Property): string[] => {
  const images: string[] = [];
  
  // 1. Building reference image (with arrow indicator) - ALWAYS FIRST
  const buildingRef = getBuildingReferenceImage(property.block);
  if (buildingRef) images.push(buildingRef);
  
  // 2. Interior images by condo type (living, kitchen, bedrooms)
  const interiorImages = getInteriorImagesByType(property.modelType || 'standard-1br');
  images.push(...interiorImages);
  
  // 3. Building exterior views
  const buildingImages = getBuildingExteriorImages(property.block);
  images.push(...buildingImages);
  
  // 4. View-specific images (ocean, pool, garden views)
  const viewImages = getViewSpecificImages(property.view);
  images.push(...viewImages);
  
  // 5. Aerial and contextual views
  const contextualImages = getContextualImages(property);
  images.push(...contextualImages);
  
  // 6. Amenity previews for premium properties
  if (property.featured || property.type === 'penthouse') {
    const amenityPreviews = getAmenityPreviewImages();
    images.push(...amenityPreviews.slice(0, 2));
  }
  
  // Remove duplicates and ensure minimum 10 images
  const uniqueImages = [...new Set(images)];
  
  // If we have less than 10 images, add more from general gallery
  if (uniqueImages.length < 10) {
    const additionalImages = getAdditionalGalleryImages(property, 10 - uniqueImages.length);
    uniqueImages.push(...additionalImages);
  }
  
  return uniqueImages.slice(0, 15); // Cap at 15 for performance
};

/**
 * Get building reference image with arrow indicator
 */
export const getBuildingReferenceImage = (block: string): string => {
  const blockLower = block.toLowerCase();
  return `/images/buildings/building-${blockLower}/building-${blockLower}.png`;
};

/**
 * Get comprehensive interior images by condo type
 */
export const getInteriorImagesByType = (modelType: string): string[] => {
  const mapping = MODEL_IMAGE_MAP[modelType];
  if (!mapping) return [];
  
  const images: string[] = [];
  const basePath = `/images/properties/${mapping.type}/${mapping.subtype}`;
  
  // Living area images (3-4 images)
  const livingImages = [
    `${basePath}/living/interior_14-photo.jpg`,
    `${basePath}/living/interior_17-photo.jpg`,
    `${basePath}/living/interior_18-photo.jpg`
  ];
  
  // Kitchen images (2-3 images)
  const kitchenImages = [
    `${basePath}/kitchen/interior_16-photo.jpg`,
    `${basePath}/kitchen/interior_51-imagen.jpg`
  ];
  
  // Bedroom images (2 images)
  const bedroomImages = [
    `${basePath}/room/interior_44-imagen.jpg`,
    `${basePath}/room/interior_45-imagen.jpg`
  ];
  
  // Add living room images
  images.push(...livingImages);
  
  // Add kitchen images
  images.push(...kitchenImages);
  
  // Add bedroom images
  images.push(...bedroomImages);
  
  // Add extra images for 2-bedroom and penthouse units
  if (mapping.type === '2-bedroom' || mapping.subtype === 'penthouse') {
    images.push(
      `${basePath}/living/interior_52-imagen.jpg`,
      `${basePath}/living/interior_53-imagen.jpg`,
      `${basePath}/kitchen/interior_54-imagen.jpg`
    );
  }
  
  return images;
};

/**
 * Get building exterior images
 */
export const getBuildingExteriorImages = (block: string): string[] => {
  const blockLower = block.toLowerCase();
  const buildingImages = BUILDING_IMAGES[blockLower];
  
  if (!buildingImages || buildingImages.length <= 1) {
    return [];
  }
  
  // Return all except the first one (which is the reference image)
  return buildingImages.slice(1);
};

/**
 * Get view-specific images based on property view
 */
export const getViewSpecificImages = (view: Property['view']): string[] => {
  const images: string[] = [];
  
  switch (view) {
    case 'ocean':
      images.push(
        '/images/beach-views/10_1-sunny-day-copy-copy-copy-copy.jpg',
        '/images/beach-views/10_38-imagen.jpg',
        '/images/beach-views/41.jpg',
        '/images/beach-views/a-1_1-sunny-day-copy.jpg'
      );
      break;
    case 'partial-ocean':
      images.push(
        '/images/beach-views/9.jpg',
        '/images/beach-views/9-copia.jpg',
        '/images/beach-views/ocean_1-sunny-day-copy.jpg'
      );
      break;
    case 'pool':
      images.push(
        '/images/amenities/pool/ocean_23-imagen.jpg',
        '/images/amenities/pool/oc_23-imagen.jpg',
        '/images/amenities/pool/oc_24-imagen.jpg',
        '/images/amenities/pool/oc_35-imagen.jpg'
      );
      break;
    case 'garden':
      images.push(
        '/images/aerial-views/building.jpg',
        '/images/aerial-views/building2.jpg',
        '/images/aerial-views/interior_27-imagen.jpg'
      );
      break;
  }
  
  return images;
};

/**
 * Get contextual and aerial view images
 */
export const getContextualImages = (property: Property): string[] => {
  const images: string[] = [];
  
  // Add aerial views for context
  images.push(
    '/images/aerial-views/a-1_1-sunny-day-copy-copy-copy-copy.jpg',
    '/images/aerial-views/v_1-sunny-day-copy-copy.jpg',
    '/images/aerial-views/ocean_10-photo.jpg'
  );
  
  // Add beachfront context images
  if (property.block === 'A' || property.block === 'B') {
    images.push('/images/beachfront-view.jpg');
  }
  
  return images;
};

/**
 * Get amenity preview images
 */
export const getAmenityPreviewImages = (): string[] => {
  return [
    '/images/amenities/restaurant/exterior/restaurant-outdoor.jpg',
    '/images/amenities/gym/10_56-imagen.jpg',
    '/images/amenities/pool/ocean_23-imagen.jpg',
    '/images/amenities/sports/teniscourt.jpg'
  ];
};

/**
 * Get additional gallery images to reach minimum count
 */
export const getAdditionalGalleryImages = (property: Property, count: number): string[] => {
  const additionalImages = [
    '/images/hero-render.jpg',
    '/images/pool-aerial.jpg',
    '/images/aerial-views/buildnobg.png',
    '/images/aerial-views/ocean_24-imagen.jpg',
    '/images/beach-views/17.jpg',
    '/images/beach-views/4_35-imagen.jpg'
  ];
  
  return additionalImages.slice(0, count);
};

/**
 * Get floor plan(s) for a property
 * Returns string for single floor plans, string[] for penthouses
 */
export const getPropertyFloorPlan = (property: Property): string | string[] | null => {
  if (!property.modelType) return null;
  
  const mapping = MODEL_IMAGE_MAP[property.modelType];
  if (!mapping) return null;
  
  const basePath = `/images/properties/${mapping.type}/${mapping.subtype}/floor-plans`;
  
  // Handle penthouses (return both floors)
  if (mapping.subtype === 'penthouse') {
    if (mapping.type === '1-bedroom') {
      return [
        `${basePath}/1bedroom-penthouse-lower-floor.jpg`,
        `${basePath}/1bedroom-penthouse-top-floor.jpg`
      ];
    } else if (mapping.type === '2-bedroom') {
      return [
        `${basePath}/2bedroom-penthouse-lower-floor.jpg`,
        `${basePath}/2bedroom-penthouse-top-floor.jpg`
      ];
    }
  }
  
  // Handle regular condos (single floor plan)
  if (mapping.type === '1-bedroom') {
    return `${basePath}/1bedroom-condo-floorplan.jpg`;
  } else if (mapping.type === '2-bedroom') {
    return `${basePath}/2bedroom-condo.jpg`;
  }
  
  return null;
};

/**
 * Get property thumbnail (randomized from gallery for variety)
 */
export const getPropertyThumbnail = (property: Property): string => {
  const images = getPropertyImages(property);
  
  if (images.length === 0) {
    return '/images/hero-render.jpg';
  }
  
  // Create a deterministic "random" selection based on property ID
  // This ensures the same property always shows the same image (no flickering)
  // but different properties get different random images
  const propertyIdHash = property.id.split('').reduce((hash, char) => {
    return hash + char.charCodeAt(0);
  }, 0);
  
  // Skip the first image (building reference) and select from interior/view images
  const availableImages = images.slice(1);
  
  if (availableImages.length === 0) {
    return images[0]; // Fallback to building reference if no other images
  }
  
  // Select a deterministic "random" image based on property ID
  const selectedIndex = propertyIdHash % availableImages.length;
  return availableImages[selectedIndex];
};

/**
 * Get multiple thumbnails for property cards
 */
export const getPropertyThumbnails = (property: Property, count: number = 5): string[] => {
  const images = getPropertyImages(property);
  return images.slice(0, count);
};

/**
 * Get formatted images for gallery components
 */
export const getPropertyGalleryImages = (property: Property): Array<{
  src: string; 
  alt: string; 
  title: string;
  category: 'building' | 'interior' | 'view' | 'context' | 'amenity';
}> => {
  const images = getPropertyImages(property);
  
  return images.map((src, index) => {
    let category: 'building' | 'interior' | 'view' | 'context' | 'amenity' = 'context';
    let title = `${property.name} - View ${index + 1}`;
    
    // Categorize images based on path
    if (src.includes('/buildings/')) {
      category = 'building';
      title = `Building ${property.block} - ${index === 0 ? 'Location Reference' : 'Exterior View'}`;
    } else if (src.includes('/properties/')) {
      category = 'interior';
      if (src.includes('/living/')) title = `${property.name} - Living Area`;
      else if (src.includes('/kitchen/')) title = `${property.name} - Kitchen`;
      else if (src.includes('/room/')) title = `${property.name} - Bedroom`;
    } else if (src.includes('/beach-views/') || src.includes('/pool/')) {
      category = 'view';
      title = `${property.name} - ${property.view.replace('-', ' ')} View`;
    } else if (src.includes('/amenities/')) {
      category = 'amenity';
      title = `${property.name} - Resort Amenities`;
    }
    
    // Create SEO-optimized alt text with location-based real estate keywords
    let seoAlt = '';
    if (category === 'building') {
      seoAlt = `${property.name} - Luxury Uvero Alto Real Estate Building View in Punta Cana`;
    } else if (category === 'interior') {
      seoAlt = `${property.name} - Premium Dominican Republic Real Estate Interior Design`;
    } else if (category === 'view') {
      seoAlt = `${property.name} - ${property.view.replace('-', ' ')} View Punta Cana Real Estate`;
    } else if (category === 'amenity') {
      seoAlt = `${property.name} - Luxury Resort Amenities Uvero Alto Real Estate`;
    } else {
      seoAlt = `${property.name} - Luxury Beachfront Condo Punta Cana Real Estate`;
    }
    
    return {
      src,
      alt: seoAlt,
      title,
      category
    };
  });
};

/**
 * Legacy compatibility functions
 */
export const getModelTypeImages = (modelType: string): string[] => {
  return getInteriorImagesByType(modelType);
};

export const getBuildingImages = (block: string): string[] => {
  return [getBuildingReferenceImage(block), ...getBuildingExteriorImages(block)];
};

export const getModelFloorPlan = (modelType: string): string | null => {
  const result = getPropertyFloorPlan({ modelType } as Property);
  return Array.isArray(result) ? result[0] : result;
};

/**
 * Helper function to check image existence (for future implementation)
 */
export const getImageWithFallback = (
  primaryPath: string, 
  fallbackPath: string = '/images/hero-render.jpg'
): string => {
  return primaryPath || fallbackPath;
};