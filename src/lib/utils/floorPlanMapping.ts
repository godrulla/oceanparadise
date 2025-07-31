/**
 * Floor Plan Mapping Utility
 * Maps property model types to their respective floor plan files
 */

export interface FloorPlanMap {
  modelType: string;
  floorPlanPath: string | string[];
  name: string;
}

export interface PropertyInfo {
  modelType?: string;
  type?: string;
  size?: number;
  bedrooms?: number;
}

// Map of model types to their floor plan paths
export const floorPlanMapping: Record<string, string | string[]> = {
  // Studios (map to 1-bedroom condo)
  'compact-studio': '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg',
  'extended-studio': '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg',
  
  // One Bedroom
  'standard-1br': '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg',
  'premium-1br': '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg',
  'corner-1br': '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg',
  'luxury-1br': '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg',
  
  // Two Bedroom
  'standard-2br': '/images/properties/2-bedroom/condo/floor-plans/2bedroom-condo.jpg',
  'corner-2br': '/images/properties/2-bedroom/condo/floor-plans/2bedroom-condo.jpg',
  
  // Penthouses (with multiple floor plans)
  'standard-penthouse': [
    '/images/properties/1-bedroom/penthouse/floor-plans/1bedroom-penthouse-lower-floor.jpg',
    '/images/properties/1-bedroom/penthouse/floor-plans/1bedroom-penthouse-top-floor.jpg'
  ],
  'premium-penthouse': [
    '/images/properties/2-bedroom/penthouse/floor-plans/2bedroom-penthouse-lower-floor.jpg',
    '/images/properties/2-bedroom/penthouse/floor-plans/2bedroom-penthouse-top-floor.jpg'
  ],
};

// Get floor plan path(s) for a property
export function getFloorPlanPath(property: PropertyInfo): string | string[] {
  // First try to use model type if available
  if (property.modelType && floorPlanMapping[property.modelType]) {
    return floorPlanMapping[property.modelType];
  }
  
  // Otherwise, determine based on property type and characteristics
  if (property.type === 'penthouse') {
    // Determine if it's 1BR or 2BR penthouse based on size or bedrooms
    if (property.bedrooms === 2 || (property.size && property.size >= 200)) {
      // 2-bedroom penthouse
      return [
        '/images/properties/2-bedroom/penthouse/floor-plans/2bedroom-penthouse-lower-floor.jpg',
        '/images/properties/2-bedroom/penthouse/floor-plans/2bedroom-penthouse-top-floor.jpg'
      ];
    } else {
      // 1-bedroom penthouse
      return [
        '/images/properties/1-bedroom/penthouse/floor-plans/1bedroom-penthouse-lower-floor.jpg',
        '/images/properties/1-bedroom/penthouse/floor-plans/1bedroom-penthouse-top-floor.jpg'
      ];
    }
  } else if (property.type === 'studio' || property.type === '1-bedroom') {
    // Studios and 1-bedrooms use 1-bedroom condo floor plan
    return '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg';
  } else if (property.type === '2-bedroom') {
    // 2-bedrooms use 2-bedroom condo floor plan
    return '/images/properties/2-bedroom/condo/floor-plans/2bedroom-condo.jpg';
  }
  
  // Default fallback
  return '/images/properties/1-bedroom/condo/floor-plans/1bedroom-condo-floorplan.jpg';
}

// Get all available floor plan types
export function getAvailableFloorPlans(): FloorPlanMap[] {
  return Object.entries(floorPlanMapping).map(([modelType, path]) => ({
    modelType,
    floorPlanPath: path,
    name: formatModelTypeName(modelType)
  }));
}

// Format model type name for display
export function formatModelTypeName(modelType: string): string {
  const names: Record<string, string> = {
    'compact-studio': 'Compact Studio (44-45 m²)',
    'extended-studio': 'Extended Studio (50-51 m²)',
    'standard-1br': 'Standard 1-Bedroom (45-50 m²)',
    'premium-1br': 'Premium 1-Bedroom (59-88 m²)',
    'corner-1br': 'Corner 1-Bedroom (88-89 m²)',
    'luxury-1br': 'Luxury 1-Bedroom (133 m²)',
    'standard-2br': 'Standard 2-Bedroom (87-88 m²)',
    'corner-2br': 'Corner 2-Bedroom (114 m²)',
    'standard-penthouse': 'Standard Penthouse (200-210 m²)',
    'premium-penthouse': 'Premium Penthouse (220-227 m²)',
  };
  
  return names[modelType] || modelType.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

// Check if a floor plan exists (placeholder for actual file checking)
export function floorPlanExists(path: string | string[]): boolean {
  // In a real implementation, this would check if the file exists
  // For now, return true for mapped floor plans
  if (Array.isArray(path)) {
    return path.every(p => Object.values(floorPlanMapping).flat().includes(p));
  }
  return Object.values(floorPlanMapping).flat().includes(path);
}