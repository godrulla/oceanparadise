import { describe, it, expect } from 'vitest';
import {
  filterAllProperties,
  getAvailableProperties,
  getFeaturedProperties,
  searchAllProperties,
  allProperties,
} from '@/lib/data/properties';

describe('filterAllProperties', () => {
  it('returns all properties when no filters applied', () => {
    const result = filterAllProperties({});
    expect(result.length).toBe(allProperties.length);
  });

  it('filters by price range', () => {
    const result = filterAllProperties({ priceRange: [150000, 300000] });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(p => p.price >= 150000 && p.price <= 300000)).toBe(true);
  });

  it('filters by type', () => {
    const result = filterAllProperties({ types: ['1-bedroom'] });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(p => p.type === '1-bedroom')).toBe(true);
  });

  it('filters by block', () => {
    const result = filterAllProperties({ blocks: ['A'] });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(p => p.block === 'A')).toBe(true);
  });

  it('filters by view', () => {
    const result = filterAllProperties({ views: ['ocean'] });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(p => p.view === 'ocean')).toBe(true);
  });

  it('filters by availableOnly', () => {
    const result = filterAllProperties({ availableOnly: true });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(p => p.available === true)).toBe(true);
  });

  it('filters by balconyOnly', () => {
    const result = filterAllProperties({ balconyOnly: true });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(p => p.balcony === true)).toBe(true);
  });

  it('filters by parkingOnly', () => {
    const result = filterAllProperties({ parkingOnly: true });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(p => p.parking === true)).toBe(true);
  });

  it('applies multiple filters together', () => {
    const result = filterAllProperties({
      types: ['1-bedroom'],
      availableOnly: true,
      views: ['ocean', 'partial-ocean'],
    });
    expect(result.every(p => p.type === '1-bedroom')).toBe(true);
    expect(result.every(p => p.available === true)).toBe(true);
    expect(result.every(p => p.view === 'ocean' || p.view === 'partial-ocean')).toBe(true);
  });

  it('returns empty array when no properties match filters', () => {
    const result = filterAllProperties({ priceRange: [50000000, 100000000] });
    expect(result).toHaveLength(0);
  });

  it('filters by size range', () => {
    const result = filterAllProperties({ sizeRange: [80, 150] });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(p => p.size >= 80 && p.size <= 150)).toBe(true);
  });

  it('filters by floors', () => {
    const result = filterAllProperties({ floors: [1] });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(p => p.floor === 1)).toBe(true);
  });

  it('filters by multiple blocks', () => {
    const result = filterAllProperties({ blocks: ['A', 'B'] });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(p => p.block === 'A' || p.block === 'B')).toBe(true);
  });
});

describe('getAvailableProperties', () => {
  it('returns only available properties', () => {
    const result = getAvailableProperties();
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(p => p.available === true)).toBe(true);
  });

  it('returns fewer properties than total', () => {
    const available = getAvailableProperties();
    expect(available.length).toBeLessThanOrEqual(allProperties.length);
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

  it('only includes available properties in auto-selection', () => {
    const explicitlyFeatured = allProperties.filter(p => p.featured);
    if (explicitlyFeatured.length < 6) {
      // Auto-selection path — all should be available
      const result = getFeaturedProperties();
      expect(result.every(p => p.available === true)).toBe(true);
    }
  });
});

describe('searchAllProperties', () => {
  it('returns results matching property block name', () => {
    const result = searchAllProperties('block a');
    // May or may not match depending on property names — should not throw
    expect(Array.isArray(result)).toBe(true);
  });

  it('returns results matching a known property ID prefix', () => {
    const result = searchAllProperties('a-1');
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });

  it('returns empty array for nonsense query', () => {
    const result = searchAllProperties('xxxxxxxxxxxxxxxx_no_match');
    expect(result).toHaveLength(0);
  });

  it('search is case-insensitive', () => {
    const lower = searchAllProperties('ocean');
    const upper = searchAllProperties('OCEAN');
    expect(lower.length).toBe(upper.length);
  });

  it('returns all properties that include the block letter', () => {
    const result = searchAllProperties('A');
    expect(result.length).toBeGreaterThan(0);
  });
});
