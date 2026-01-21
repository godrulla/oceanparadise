import { describe, it, expect } from 'vitest';

// Mock property type
interface Property {
  id: string;
  type: string;
  price: number;
  size: number;
  floor: number;
  block: string;
  available: boolean;
  view: string;
  bedrooms?: number;
}

// Property filtering logic
function filterProperties(
  properties: Property[],
  filters: {
    priceRange?: [number, number];
    bedrooms?: number[];
    sizeRange?: [number, number];
    floors?: number[];
    blocks?: string[];
    views?: string[];
    availableOnly?: boolean;
  }
): Property[] {
  return properties.filter((property) => {
    // Price filter
    if (filters.priceRange) {
      const [min, max] = filters.priceRange;
      if (property.price < min || property.price > max) return false;
    }

    // Bedrooms filter
    if (filters.bedrooms && filters.bedrooms.length > 0) {
      const propertyBedrooms = property.bedrooms || 0;
      if (!filters.bedrooms.includes(propertyBedrooms)) return false;
    }

    // Size filter
    if (filters.sizeRange) {
      const [min, max] = filters.sizeRange;
      if (property.size < min || property.size > max) return false;
    }

    // Floor filter
    if (filters.floors && filters.floors.length > 0) {
      if (!filters.floors.includes(property.floor)) return false;
    }

    // Block filter
    if (filters.blocks && filters.blocks.length > 0) {
      if (!filters.blocks.includes(property.block)) return false;
    }

    // View filter
    if (filters.views && filters.views.length > 0) {
      if (!filters.views.includes(property.view)) return false;
    }

    // Availability filter
    if (filters.availableOnly && !property.available) return false;

    return true;
  });
}

// Test data
const mockProperties: Property[] = [
  { id: 'a-101', type: '1-bedroom', price: 180000, size: 50, floor: 1, block: 'A', available: true, view: 'ocean', bedrooms: 1 },
  { id: 'a-201', type: '2-bedroom', price: 350000, size: 100, floor: 2, block: 'A', available: true, view: 'ocean', bedrooms: 2 },
  { id: 'b-301', type: 'penthouse', price: 750000, size: 200, floor: 3, block: 'B', available: false, view: 'ocean', bedrooms: 3 },
  { id: 'c-101', type: '1-bedroom', price: 160000, size: 55, floor: 1, block: 'C', available: true, view: 'pool', bedrooms: 1 },
  { id: 'd-201', type: '2-bedroom', price: 280000, size: 90, floor: 2, block: 'D', available: true, view: 'garden', bedrooms: 2 },
];

describe('Property Filtering', () => {
  it('should return all properties when no filters applied', () => {
    const result = filterProperties(mockProperties, {});
    expect(result).toHaveLength(5);
  });

  it('should filter by price range', () => {
    const result = filterProperties(mockProperties, {
      priceRange: [150000, 300000]
    });
    expect(result).toHaveLength(3);
    expect(result.every(p => p.price >= 150000 && p.price <= 300000)).toBe(true);
  });

  it('should filter by bedrooms', () => {
    const result = filterProperties(mockProperties, {
      bedrooms: [1]
    });
    expect(result).toHaveLength(2);
    expect(result.every(p => p.bedrooms === 1)).toBe(true);
  });

  it('should filter by size range', () => {
    const result = filterProperties(mockProperties, {
      sizeRange: [80, 150]
    });
    expect(result).toHaveLength(2);
    expect(result.every(p => p.size >= 80 && p.size <= 150)).toBe(true);
  });

  it('should filter by floor', () => {
    const result = filterProperties(mockProperties, {
      floors: [1, 2]
    });
    expect(result).toHaveLength(4);
    expect(result.every(p => p.floor === 1 || p.floor === 2)).toBe(true);
  });

  it('should filter by block', () => {
    const result = filterProperties(mockProperties, {
      blocks: ['A']
    });
    expect(result).toHaveLength(2);
    expect(result.every(p => p.block === 'A')).toBe(true);
  });

  it('should filter by view', () => {
    const result = filterProperties(mockProperties, {
      views: ['ocean']
    });
    expect(result).toHaveLength(3);
    expect(result.every(p => p.view === 'ocean')).toBe(true);
  });

  it('should filter available properties only', () => {
    const result = filterProperties(mockProperties, {
      availableOnly: true
    });
    expect(result).toHaveLength(4);
    expect(result.every(p => p.available === true)).toBe(true);
  });

  it('should apply multiple filters together', () => {
    const result = filterProperties(mockProperties, {
      priceRange: [150000, 400000],
      bedrooms: [1, 2],
      availableOnly: true,
      views: ['ocean', 'pool']
    });
    expect(result).toHaveLength(3);
    result.forEach(p => {
      expect(p.price).toBeGreaterThanOrEqual(150000);
      expect(p.price).toBeLessThanOrEqual(400000);
      expect([1, 2]).toContain(p.bedrooms);
      expect(p.available).toBe(true);
      expect(['ocean', 'pool']).toContain(p.view);
    });
  });

  it('should return empty array when no properties match filters', () => {
    const result = filterProperties(mockProperties, {
      priceRange: [1000000, 2000000]
    });
    expect(result).toHaveLength(0);
  });
});
