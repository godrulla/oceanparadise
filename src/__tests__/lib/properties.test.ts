import { describe, it, expect } from 'vitest';
import {
  filterAllProperties,
  getFeaturedProperties,
  searchAllProperties,
  getRelatedProperties,
  getAvailableProperties,
  formatPrice,
  allProperties,
} from '@/lib/data/properties';

describe('filterAllProperties', () => {
  it('returns all properties with no filters', () => {
    const result = filterAllProperties({});
    expect(result.length).toBe(allProperties.length);
  });

  it('filters by price range correctly', () => {
    const result = filterAllProperties({ priceRange: [140000, 200000] });
    expect(result.length).toBeGreaterThan(0);
    result.forEach(p => {
      expect(p.price).toBeGreaterThanOrEqual(140000);
      expect(p.price).toBeLessThanOrEqual(200000);
    });
  });

  it('filters by type "1-bedroom"', () => {
    const result = filterAllProperties({ types: ['1-bedroom'] });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(p => p.type === '1-bedroom')).toBe(true);
  });

  it('filters by type "penthouse"', () => {
    const result = filterAllProperties({ types: ['penthouse'] });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(p => p.type === 'penthouse')).toBe(true);
  });

  it('filters available only', () => {
    const result = filterAllProperties({ availableOnly: true });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(p => p.available)).toBe(true);
  });

  it('filters by ocean view', () => {
    const result = filterAllProperties({ views: ['ocean'] });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(p => p.view === 'ocean')).toBe(true);
  });

  it('combines type + availableOnly filters', () => {
    const result = filterAllProperties({ types: ['1-bedroom'], availableOnly: true });
    expect(result.every(p => p.type === '1-bedroom' && p.available)).toBe(true);
  });

  it('returns empty array when no properties match', () => {
    const result = filterAllProperties({ priceRange: [99999999, 199999999] });
    expect(result).toHaveLength(0);
  });
});

describe('getFeaturedProperties', () => {
  it('returns at most 6 properties', () => {
    const result = getFeaturedProperties();
    expect(result.length).toBeLessThanOrEqual(6);
  });

  it('returns at least 1 property', () => {
    const result = getFeaturedProperties();
    expect(result.length).toBeGreaterThan(0);
  });

  it('only returns available properties in auto-selection mode', () => {
    const explicitlyFeatured = allProperties.filter(p => p.featured);
    if (explicitlyFeatured.length < 6) {
      const result = getFeaturedProperties();
      expect(result.every(p => p.available)).toBe(true);
    }
  });

  it('returns Property objects with required fields', () => {
    const result = getFeaturedProperties();
    result.forEach(p => {
      expect(typeof p.id).toBe('string');
      expect(typeof p.price).toBe('number');
      expect(typeof p.type).toBe('string');
    });
  });
});

describe('searchAllProperties', () => {
  it('returns an array', () => {
    expect(Array.isArray(searchAllProperties('ocean'))).toBe(true);
  });

  it('finds properties by partial ID match', () => {
    const result = searchAllProperties('a-1');
    expect(result.length).toBeGreaterThan(0);
  });

  it('returns empty array for no-match query', () => {
    const result = searchAllProperties('zzz_no_match_xyzxyz');
    expect(result).toHaveLength(0);
  });

  it('is case-insensitive', () => {
    const lower = searchAllProperties('ocean');
    const upper = searchAllProperties('OCEAN');
    expect(lower.length).toBe(upper.length);
  });

  it('finds properties by block letter', () => {
    const result = searchAllProperties('A');
    expect(result.length).toBeGreaterThan(0);
    // At least some results should have block A
    expect(result.some(p => p.block === 'A')).toBe(true);
  });
});

describe('getRelatedProperties', () => {
  it('excludes the current property', () => {
    const [first] = allProperties;
    const result = getRelatedProperties(first.id, first.type);
    expect(result.every(p => p.id !== first.id)).toBe(true);
  });

  it('only returns properties of the same type', () => {
    const studio = allProperties.find(p => p.type === 'studio');
    if (studio) {
      const result = getRelatedProperties(studio.id, 'studio');
      expect(result.every(p => p.type === 'studio')).toBe(true);
    }
  });

  it('only returns available properties (Phase 2 fix)', () => {
    const [first] = allProperties;
    const result = getRelatedProperties(first.id, first.type, 10);
    expect(result.every(p => p.available === true)).toBe(true);
  });

  it('respects the limit parameter', () => {
    const [first] = allProperties;
    const result = getRelatedProperties(first.id, first.type, 2);
    expect(result.length).toBeLessThanOrEqual(2);
  });

  it('defaults limit to 3', () => {
    const [first] = allProperties;
    const result = getRelatedProperties(first.id, first.type);
    expect(result.length).toBeLessThanOrEqual(3);
  });
});

describe('getAvailableProperties', () => {
  it('returns only available properties', () => {
    const result = getAvailableProperties();
    expect(result.every(p => p.available)).toBe(true);
  });

  it('returns at least some properties', () => {
    expect(getAvailableProperties().length).toBeGreaterThan(0);
  });
});

describe('formatPrice', () => {
  it('formats $147,000 correctly', () => {
    expect(formatPrice(147000)).toBe('$147,000');
  });

  it('formats $1,000,000 correctly', () => {
    expect(formatPrice(1000000)).toBe('$1,000,000');
  });

  it('formats $0 correctly', () => {
    expect(formatPrice(0)).toBe('$0');
  });

  it('formats negative values', () => {
    expect(formatPrice(-500)).toBe('-$500');
  });
});
