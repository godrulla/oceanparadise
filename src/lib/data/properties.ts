export interface Property {
  id: string;
  name: string;
  type: 'studio' | '1-bedroom' | '2-bedroom' | '3-bedroom' | 'penthouse';
  price: number;
  size: number;
  floor: number;
  block: string;
  features: string[];
  images: string[];
  available: boolean;
  featured: boolean;
  description?: string;
  floorPlan?: string;
  view: 'ocean' | 'garden' | 'pool' | 'partial-ocean';
  bathrooms: number;
  balcony: boolean;
  parking: boolean;
  pricePerSqm?: number;
  sqFt?: number;
  interestedParties?: number;
  estimatedROI?: number;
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
  return allProperties.filter(property => property.featured).slice(0, 6);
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

export const getPropertyStats = () => {
  const available = allProperties.filter(p => p.available);
  const sold = allProperties.filter(p => !p.available);
  
  const prices = allProperties.map(p => p.price).filter(p => p > 0);
  const sizes = allProperties.map(p => p.size);
  
  return {
    total: allProperties.length,
    available: available.length,
    sold: sold.length,
    soldPercentage: Math.round((sold.length / allProperties.length) * 100),
    blocks: [...new Set(allProperties.map(p => p.block))],
    priceRange: {
      min: Math.min(...prices),
      max: Math.max(...prices),
      average: Math.round(prices.reduce((a, b) => a + b, 0) / prices.length)
    },
    sizeRange: {
      min: Math.min(...sizes),
      max: Math.max(...sizes),
      average: Math.round(sizes.reduce((a, b) => a + b, 0) / sizes.length)
    }
  };
};