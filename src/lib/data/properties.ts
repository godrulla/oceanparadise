export interface Property {
  id: string;
  name: string;
  type: 'studio' | '1-bedroom' | '2-bedroom' | '3-bedroom' | 'penthouse';
  modelType?: 'compact-studio' | 'extended-studio' | 'standard-1br' | 'premium-1br' | 'corner-1br' | 'luxury-1br' | 'standard-2br' | 'corner-2br' | 'standard-penthouse' | 'premium-penthouse';
  price: number;
  size: number;
  floor: number;
  block: string;
  features: string[];
  images: string[];
  available: boolean;
  featured: boolean;
  description?: string;
  floorPlan?: string | string[];
  view: 'ocean' | 'garden' | 'pool' | 'partial-ocean';
  bathrooms: number;
  balcony: boolean;
  parking: boolean;
  pricePerSqm?: number;
  sqFt?: number;
  interestedParties?: number;
  estimatedROI?: number;
  cornerUnit?: boolean;
  floorPremium?: number;
  availableViews?: ('ocean' | 'garden' | 'pool' | 'partial-ocean')[];
}

export interface Amenity {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'pool' | 'beach' | 'fitness' | 'dining' | 'entertainment' | 'services';
}

// Load properties from generated JSON file
import propertiesData from './properties.json';

// Cast the imported data to Property array
export const allProperties: Property[] = propertiesData as Property[];

// Amenities data
export const amenities: Amenity[] = [
  {
    id: 'beach-access',
    name: 'Private Beach Access',
    description: 'Direct access to pristine Uvero Alto beach with white sand and crystal-clear waters',
    icon: '🏖️',
    category: 'beach'
  },
  {
    id: 'infinity-pool',
    name: 'Infinity Pool',
    description: 'Stunning infinity pool overlooking the Caribbean Sea with integrated spa features',
    icon: '🏊‍♀️',
    category: 'pool'
  },
  {
    id: 'fitness-center',
    name: 'State-of-the-Art Fitness Center',
    description: 'Fully equipped gymnasium with modern equipment and personal training services',
    icon: '💪',
    category: 'fitness'
  },
  {
    id: 'spa-wellness',
    name: 'Spa & Wellness Center',
    description: 'Full-service spa offering massages, treatments, and wellness programs',
    icon: '🧘‍♀️',
    category: 'fitness'
  },
  {
    id: 'gourmet-restaurant',
    name: 'Gourmet Restaurant',
    description: 'Fine dining restaurant featuring international cuisine and ocean views',
    icon: '🍽️',
    category: 'dining'
  },
  {
    id: 'poolside-bar',
    name: 'Poolside Bar & Grill',
    description: 'Casual dining and cocktails with stunning pool and ocean views',
    icon: '🍹',
    category: 'dining'
  },
  {
    id: 'tennis-court',
    name: 'Professional Tennis Court',
    description: 'Regulation tennis court with professional lighting for day and night play',
    icon: '🎾',
    category: 'entertainment'
  },
  {
    id: 'kids-club',
    name: 'Kids Club & Playground',
    description: 'Supervised children\'s activities and safe playground area',
    icon: '🎮',
    category: 'entertainment'
  },
  {
    id: 'concierge',
    name: '24/7 Concierge Service',
    description: 'Professional concierge team available around the clock for all your needs',
    icon: '🛎️',
    category: 'services'
  },
  {
    id: 'security',
    name: '24/7 Security',
    description: 'Round-the-clock security personnel and surveillance for complete peace of mind',
    icon: '🛡️',
    category: 'services'
  },
  {
    id: 'shopping',
    name: 'Shopping Center',
    description: 'On-site supermarket and boutique shops for convenience',
    icon: '🛍️',
    category: 'services'
  },
  {
    id: 'golf-cart-service',
    name: 'Golf Cart Transportation',
    description: 'Premium golf cart service directly from elegant lobby to your unit',
    icon: '🚗',
    category: 'services'
  },
  {
    id: 'rooftop-amenities',
    name: 'Rooftop Bar & Lounge',
    description: 'Exclusive rooftop areas with bar, lounge, and panoramic ocean views',
    icon: '🌅',
    category: 'entertainment'
  },
  {
    id: 'commercial-complex',
    name: 'Commercial Complex',
    description: 'Integrated restaurants, cafés, boutiques, and business center within development',
    icon: '🏢',
    category: 'services'
  },
  {
    id: 'smart-systems',
    name: 'Intelligent Security Systems',
    description: '24/7 surveillance with smart security technology and controlled access',
    icon: '📱',
    category: 'services'
  }
];

// Formatting functions
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

export const formatPricePerSqm = (pricePerSqm: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(pricePerSqm);
};

// ROI and rental calculations
export const MONTHLY_RENT_RATE = 0.008; // 0.8% monthly return

export const calculateMonthlyRent = (propertyPrice: number): number => {
  return Math.round(propertyPrice * MONTHLY_RENT_RATE);
};

export const calculateAnnualROI = (monthlyRentRate: number = MONTHLY_RENT_RATE): number => {
  return parseFloat((monthlyRentRate * 12 * 100).toFixed(1));
};

export const formatROI = (roi: number): string => {
  return `${roi}%`;
};

export const formatMonthlyRent = (rent: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(rent);
};

// Utility functions
export const getPropertiesByType = (type: Property['type']): Property[] => {
  return allProperties.filter(property => property.type === type);
};

export const getFeaturedProperties = (): Property[] => {
  // If no properties are explicitly marked as featured in CSV, 
  // automatically select diverse featured properties
  const explicitlyFeatured = allProperties.filter(property => property.featured);
  
  if (explicitlyFeatured.length >= 6) {
    return explicitlyFeatured.slice(0, 6);
  }
  
  // Auto-select featured properties: focus on value and diversity
  const available = allProperties.filter(property => property.available);
  const featured: Property[] = [];
  
  // Priority 1: Affordable ground floor corner unit with garden (great value)
  const gardenCornerUnit = available.find(p => 
    p.id === 'd-101' || p.id === 'e-101' // Corner units with garden, ground floor, $171,600
  );
  if (gardenCornerUnit) {
    featured.push(gardenCornerUnit);
  }
  
  // Priority 2: Very affordable 1-bedroom with garden views
  const affordableOneBed = available.find(p => 
    p.id === 'd-102' // 1-bedroom with garden, ground floor, $147,100
  );
  if (affordableOneBed) {
    featured.push(affordableOneBed);
  }
  
  // Priority 3: Top floor 1-bedroom with great views (penthouse feel, lower price)
  const topFloorOneBed = available.find(p => 
    p.id === 'd-402' // 1-bedroom top floor, $243,200
  );
  if (topFloorOneBed) {
    featured.push(topFloorOneBed);
  }
  
  // Priority 4: Affordable penthouse (great value for penthouse)
  const affordablePenthouse = available.find(p => 
    p.id === 'a-411' // Penthouse with ocean view, $545,200
  );
  if (affordablePenthouse) {
    featured.push(affordablePenthouse);
  }
  
  // Priority 5: Mid-range ocean view property
  const oceanViewMidRange = available.find(p => 
    (p.block === 'A' || p.block === 'B') && 
    p.view === 'ocean' && 
    p.price < 400000 &&
    p.type === '1-bedroom' &&
    !featured.includes(p)
  );
  if (oceanViewMidRange) {
    featured.push(oceanViewMidRange);
  }
  
  // Priority 6: 2-bedroom value option
  const twoBedroom = available.find(p => 
    p.type === '2-bedroom' && 
    p.price < 500000 &&
    !featured.includes(p)
  );
  if (twoBedroom) {
    featured.push(twoBedroom);
  }
  
  // Fill any remaining slots with diverse options prioritizing value
  if (featured.length < 6) {
    const remaining = available
      .filter(p => !featured.includes(p) && p.price > 0)
      .sort((a, b) => {
        // Sort by value ratio (features vs price)
        const aValue = a.features.length / (a.price / 100000);
        const bValue = b.features.length / (b.price / 100000);
        return bValue - aValue;
      });
    
    featured.push(...remaining.slice(0, 6 - featured.length));
  }
  
  return featured.slice(0, 6);
};

export const getAvailableProperties = (): Property[] => {
  return allProperties.filter(property => property.available);
};

export const getPropertyById = (id: string): Property | undefined => {
  return allProperties.find(property => property.id === id);
};

export const getRelatedProperties = (currentId: string, type: Property['type'], limit: number = 3): Property[] => {
  return allProperties
    .filter(property => property.id !== currentId && property.type === type)
    .slice(0, limit);
};

// Additional utility functions for properties page
export const getAllRealProperties = (): Property[] => {
  return allProperties;
};

export const searchAllProperties = (query: string): Property[] => {
  const lowercaseQuery = query.toLowerCase();
  return allProperties.filter(property => 
    property.name.toLowerCase().includes(lowercaseQuery) ||
    property.id.toLowerCase().includes(lowercaseQuery) ||
    property.block.toLowerCase().includes(lowercaseQuery) ||
    property.description?.toLowerCase().includes(lowercaseQuery) ||
    property.features.some(feature => feature.toLowerCase().includes(lowercaseQuery))
  );
};

export const filterAllProperties = (filters: {
  priceRange?: [number, number];
  sizeRange?: [number, number];
  blocks?: string[];
  types?: string[];
  floors?: number[];
  views?: string[];
  bathrooms?: number[];
  availableOnly?: boolean;
  featuredOnly?: boolean;
  parkingOnly?: boolean;
  balconyOnly?: boolean;
}): Property[] => {
  return allProperties.filter(property => {
    if (filters.priceRange) {
      const [minPrice, maxPrice] = filters.priceRange;
      if (property.price < minPrice || property.price > maxPrice) return false;
    }

    if (filters.sizeRange) {
      const [minSize, maxSize] = filters.sizeRange;
      if (property.size < minSize || property.size > maxSize) return false;
    }

    if (filters.blocks && filters.blocks.length > 0) {
      if (!filters.blocks.includes(property.block)) return false;
    }

    if (filters.types && filters.types.length > 0) {
      if (!filters.types.includes(property.type)) return false;
    }

    if (filters.floors && filters.floors.length > 0) {
      if (!filters.floors.includes(property.floor)) return false;
    }

    if (filters.views && filters.views.length > 0) {
      if (!filters.views.includes(property.view)) return false;
    }

    if (filters.bathrooms && filters.bathrooms.length > 0) {
      if (!filters.bathrooms.some(bathCount => property.bathrooms >= bathCount)) return false;
    }

    if (filters.availableOnly && !property.available) return false;
    if (filters.featuredOnly && !property.featured) return false;
    if (filters.parkingOnly && !property.parking) return false;
    if (filters.balconyOnly && !property.balcony) return false;

    return true;
  });
};

// Property model utility functions
export const getModelDisplayName = (modelType?: string): string => {
  const modelNames: Record<string, string> = {
    'compact-studio': 'Compact Studio',
    'extended-studio': 'Extended Studio', 
    'standard-1br': 'Standard 1-Bedroom',
    'premium-1br': 'Premium 1-Bedroom',
    'corner-1br': 'Corner 1-Bedroom',
    'luxury-1br': 'Luxury 1-Bedroom',
    'standard-2br': 'Standard 2-Bedroom',
    'corner-2br': 'Corner 2-Bedroom',
    'standard-penthouse': 'Standard Penthouse',
    'premium-penthouse': 'Premium Penthouse'
  };
  
  return modelNames[modelType || ''] || 'Standard Unit';
};

export const getModelSizeRange = (modelType?: string): string => {
  const sizeRanges: Record<string, string> = {
    'compact-studio': '44-45 sq.m (473-485 sq.ft)',
    'extended-studio': '50-51 sq.m (540-550 sq.ft)',
    'standard-1br': '45-50 sq.m (485-540 sq.ft)',
    'premium-1br': '59-88 sq.m (635-950 sq.ft)',
    'corner-1br': '88-89 sq.m (950-960 sq.ft)',
    'luxury-1br': '133 sq.m (1,432 sq.ft)',
    'standard-2br': '87-88 sq.m (935-950 sq.ft)',
    'corner-2br': '114 sq.m (1,223 sq.ft)',
    'standard-penthouse': '200-210 sq.m (2,150-2,260 sq.ft)',
    'premium-penthouse': '220-227 sq.m (2,370-2,440 sq.ft)'
  };
  
  return sizeRanges[modelType || ''] || 'Size varies';
};

export const getPropertiesByModel = (modelType: string): Property[] => {
  return allProperties.filter(p => p.modelType === modelType);
};

export const getAvailableModels = (): string[] => {
  const models = new Set<string>();
  allProperties.forEach(p => {
    if (p.modelType) models.add(p.modelType);
  });
  return Array.from(models).sort();
};

interface ModelStats {
  total: number;
  available: number;
  priceRange: { min: number; max: number };
  sizeRange: { min: number; max: number };
}

export const getModelStats = () => {
  const modelBreakdown = allProperties.reduce((acc, p) => {
    if (p.modelType) {
      if (!acc[p.modelType]) {
        acc[p.modelType] = {
          total: 0,
          available: 0,
          priceRange: { min: Infinity, max: 0 },
          sizeRange: { min: Infinity, max: 0 }
        };
      }
      
      acc[p.modelType].total++;
      if (p.available) acc[p.modelType].available++;
      
      acc[p.modelType].priceRange.min = Math.min(acc[p.modelType].priceRange.min, p.price);
      acc[p.modelType].priceRange.max = Math.max(acc[p.modelType].priceRange.max, p.price);
      acc[p.modelType].sizeRange.min = Math.min(acc[p.modelType].sizeRange.min, p.size);
      acc[p.modelType].sizeRange.max = Math.max(acc[p.modelType].sizeRange.max, p.size);
    }
    return acc;
  }, {} as Record<string, ModelStats>);
  
  return modelBreakdown;
};