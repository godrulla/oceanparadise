import { describe, it, expect } from 'vitest';
import {
  formatPrice,
  formatPricePerSqm,
  calculateMonthlyRent,
  calculateAnnualROI,
  formatROI,
  MONTHLY_RENT_RATE,
} from '@/lib/data/properties';

describe('formatPrice', () => {
  it('formats prices with USD currency and commas', () => {
    expect(formatPrice(147000)).toBe('$147,000');
    expect(formatPrice(250000)).toBe('$250,000');
    expect(formatPrice(850000)).toBe('$850,000');
  });

  it('handles zero', () => {
    expect(formatPrice(0)).toBe('$0');
  });

  it('handles large numbers', () => {
    expect(formatPrice(1000000)).toBe('$1,000,000');
    expect(formatPrice(5500000)).toBe('$5,500,000');
  });

  it('formats negative prices', () => {
    expect(formatPrice(-1000)).toBe('-$1,000');
  });
});

describe('formatPricePerSqm', () => {
  it('formats price per sqm as USD with no decimals', () => {
    expect(formatPricePerSqm(3000)).toBe('$3,000');
    expect(formatPricePerSqm(5500)).toBe('$5,500');
  });

  it('handles zero', () => {
    expect(formatPricePerSqm(0)).toBe('$0');
  });
});

describe('calculateMonthlyRent', () => {
  it('calculates 0.8% of property price monthly', () => {
    // 200000 * 0.008 = 1600
    expect(calculateMonthlyRent(200000)).toBe(1600);
  });

  it('rounds to nearest integer', () => {
    // 147100 * 0.008 = 1176.8 → rounds to 1177
    const result = calculateMonthlyRent(147100);
    expect(Number.isInteger(result)).toBe(true);
  });

  it('returns zero for zero price', () => {
    expect(calculateMonthlyRent(0)).toBe(0);
  });

  it('uses the MONTHLY_RENT_RATE constant', () => {
    const price = 500000;
    expect(calculateMonthlyRent(price)).toBe(Math.round(price * MONTHLY_RENT_RATE));
  });
});

describe('calculateAnnualROI', () => {
  it('returns 9.6% annual ROI at default monthly rate', () => {
    expect(calculateAnnualROI()).toBe(9.6);
  });

  it('returns correct annual ROI for custom monthly rate', () => {
    // 0.006 * 12 * 100 = 7.2
    expect(calculateAnnualROI(0.006)).toBe(7.2);
  });

  it('returns 0 for zero rate', () => {
    expect(calculateAnnualROI(0)).toBe(0);
  });

  it('returns value rounded to one decimal place', () => {
    const result = calculateAnnualROI(0.0075);
    expect(result).toBe(9.0);
  });
});

describe('formatROI', () => {
  it('formats ROI as percentage string', () => {
    expect(formatROI(9.6)).toBe('9.6%');
    expect(formatROI(0)).toBe('0%');
  });

  it('preserves the numeric value verbatim', () => {
    expect(formatROI(12.5)).toBe('12.5%');
  });
});

describe('MONTHLY_RENT_RATE constant', () => {
  it('is 0.008 (0.8% monthly)', () => {
    expect(MONTHLY_RENT_RATE).toBe(0.008);
  });

  it('yields 9.6% annual ROI', () => {
    expect(MONTHLY_RENT_RATE * 12 * 100).toBeCloseTo(9.6, 5);
  });
});
