import { describe, it, expect } from 'vitest';

// Price formatting utility
function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

// ROI calculation utility
function calculateROI(monthlyRate: number, months: number = 12): number {
  return parseFloat((monthlyRate * months * 100).toFixed(1));
}

// Size conversion utility
function m2ToSqFt(m2: number): number {
  return Math.round(m2 * 10.764);
}

describe('Price Formatting', () => {
  it('should format prices correctly', () => {
    expect(formatPrice(147000)).toBe('$147,000');
    expect(formatPrice(250000)).toBe('$250,000');
    expect(formatPrice(850000)).toBe('$850,000');
  });

  it('should handle zero and negative prices', () => {
    expect(formatPrice(0)).toBe('$0');
    expect(formatPrice(-1000)).toBe('-$1,000');
  });

  it('should format large numbers with proper separators', () => {
    expect(formatPrice(1000000)).toBe('$1,000,000');
    expect(formatPrice(5500000)).toBe('$5,500,000');
  });
});

describe('ROI Calculations', () => {
  it('should calculate annual ROI correctly', () => {
    const monthlyRate = 0.008; // 0.8% monthly
    expect(calculateROI(monthlyRate, 12)).toBe(9.6); // 9.6% annual
  });

  it('should calculate custom period ROI', () => {
    const monthlyRate = 0.008;
    expect(calculateROI(monthlyRate, 6)).toBe(4.8); // 6 months
    expect(calculateROI(monthlyRate, 24)).toBe(19.2); // 2 years
  });

  it('should handle zero rate', () => {
    expect(calculateROI(0, 12)).toBe(0);
  });

  it('should round to one decimal place', () => {
    const monthlyRate = 0.0075; // 0.75%
    expect(calculateROI(monthlyRate, 12)).toBe(9.0);
  });
});

describe('Size Conversions', () => {
  it('should convert square meters to square feet', () => {
    expect(m2ToSqFt(50)).toBe(538); // Studio
    expect(m2ToSqFt(100)).toBe(1076); // 2BR
    expect(m2ToSqFt(200)).toBe(2153); // Penthouse
  });

  it('should round to nearest integer', () => {
    expect(m2ToSqFt(45.5)).toBe(490);
    expect(m2ToSqFt(89.7)).toBe(966); // 89.7 * 10.764 = 965.65 → 966
  });

  it('should handle zero', () => {
    expect(m2ToSqFt(0)).toBe(0);
  });
});
