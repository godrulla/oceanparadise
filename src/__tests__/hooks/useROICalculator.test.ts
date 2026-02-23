import { renderHook, act } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { useROICalculator } from '@/hooks/useROICalculator';

describe('useROICalculator', () => {
  describe('Initial State', () => {
    it('should initialize with default values', () => {
      const { result } = renderHook(() => useROICalculator());

      expect(result.current.inputs).toEqual({
        propertyValue: 250000,
        downPaymentPercent: 30,
        monthlyRent: 2500,
        annualAppreciation: 6,
        occupancyRate: 85,
        managementFeePercent: 30,
        monthlyMaintenance: 250,
      });
    });
  });

  describe('Basic ROI Calculations', () => {
    it('should calculate initial investment correctly', () => {
      const { result } = renderHook(() => useROICalculator());

      // 250,000 * 30% = 75,000
      expect(result.current.results.initialInvestment).toBe(75000);
    });

    it('should calculate annual rental income with occupancy rate', () => {
      const { result } = renderHook(() => useROICalculator());

      // 2,500 * 12 = 30,000
      // 30,000 * 85% = 25,500
      expect(result.current.results.annualRentalIncome).toBe(25500);
    });

    it('should calculate annual appreciation correctly', () => {
      const { result } = renderHook(() => useROICalculator());

      // 250,000 * 6% = 15,000
      expect(result.current.results.annualAppreciationAmount).toBe(15000);
    });

    it('should calculate annual expenses (management + maintenance)', () => {
      const { result } = renderHook(() => useROICalculator());

      // Management: 25,500 * 30% = 7,650
      // Maintenance: 250 * 12 = 3,000
      // Total: 10,650
      expect(result.current.results.annualExpenses).toBe(10650);
    });

    it('should calculate net annual income', () => {
      const { result } = renderHook(() => useROICalculator());

      // Rental Income: 25,500
      // Expenses: 10,650
      // Net: 14,850
      expect(result.current.results.netAnnualIncome).toBe(14850);
    });

    it('should calculate total annual return (net income + appreciation)', () => {
      const { result } = renderHook(() => useROICalculator());

      // Net Income: 14,850
      // Appreciation: 15,000
      // Total: 29,850
      expect(result.current.results.totalAnnualReturn).toBe(29850);
    });

    it('should calculate ROI percentage correctly', () => {
      const { result } = renderHook(() => useROICalculator());

      // Total Return: 29,850
      // Investment: 75,000
      // ROI: (29,850 / 75,000) * 100 = 39.8%
      expect(result.current.results.roiPercentage).toBeCloseTo(39.8, 1);
    });

    it('should calculate cash-on-cash return', () => {
      const { result } = renderHook(() => useROICalculator());

      // Net Income: 14,850
      // Investment: 75,000
      // CoC: (14,850 / 75,000) * 100 = 19.8%
      expect(result.current.results.cashOnCashReturn).toBeCloseTo(19.8, 1);
    });
  });

  describe('5-Year Projections', () => {
    it('should project property value after 5 years with compound interest', () => {
      const { result } = renderHook(() => useROICalculator());

      // 250,000 * (1.06)^5 = 334,556.38
      expect(result.current.results.projectedValue5Years).toBeCloseTo(334556.38, 1);
    });

    it('should calculate total 5-year return', () => {
      const { result } = renderHook(() => useROICalculator());

      // Net annual income: 14,850
      // 5 years rental: 14,850 * 5 = 74,250
      // Appreciation: 334,556.38 - 250,000 = 84,556.38
      // Total: 158,806.38
      expect(result.current.results.totalReturn5Years).toBeCloseTo(158806.38, 1);
    });
  });

  describe('Input Updates', () => {
    it('should update property value and recalculate', () => {
      const { result } = renderHook(() => useROICalculator());

      act(() => {
        result.current.updateInput('propertyValue', 300000);
      });

      expect(result.current.inputs.propertyValue).toBe(300000);
      // 300,000 * 30% = 90,000
      expect(result.current.results.initialInvestment).toBe(90000);
      // 300,000 * 6% = 18,000
      expect(result.current.results.annualAppreciationAmount).toBe(18000);
    });

    it('should update down payment percent and recalculate', () => {
      const { result } = renderHook(() => useROICalculator());

      act(() => {
        result.current.updateInput('downPaymentPercent', 50);
      });

      expect(result.current.inputs.downPaymentPercent).toBe(50);
      // 250,000 * 50% = 125,000
      expect(result.current.results.initialInvestment).toBe(125000);
    });

    it('should update monthly rent and recalculate rental income', () => {
      const { result } = renderHook(() => useROICalculator());

      act(() => {
        result.current.updateInput('monthlyRent', 3000);
      });

      // 3,000 * 12 * 85% = 30,600
      expect(result.current.results.annualRentalIncome).toBe(30600);
    });

    it('should update occupancy rate and recalculate', () => {
      const { result } = renderHook(() => useROICalculator());

      act(() => {
        result.current.updateInput('occupancyRate', 100);
      });

      // 2,500 * 12 * 100% = 30,000
      expect(result.current.results.annualRentalIncome).toBe(30000);
    });

    it('should update management fee percent and recalculate expenses', () => {
      const { result } = renderHook(() => useROICalculator());

      act(() => {
        result.current.updateInput('managementFeePercent', 20);
      });

      // Rental: 25,500
      // Management: 25,500 * 20% = 5,100
      // Maintenance: 3,000
      // Total: 8,100
      expect(result.current.results.annualExpenses).toBe(8100);
    });
  });

  describe('Edge Cases', () => {
    it('should handle 0% down payment', () => {
      const { result } = renderHook(() => useROICalculator());

      act(() => {
        result.current.updateInput('downPaymentPercent', 0);
      });

      expect(result.current.results.initialInvestment).toBe(0);
      // Should avoid division by zero - ROI should be Infinity
      expect(result.current.results.roiPercentage).toBe(Infinity);
    });

    it('should handle 0% occupancy rate', () => {
      const { result } = renderHook(() => useROICalculator());

      act(() => {
        result.current.updateInput('occupancyRate', 0);
      });

      expect(result.current.results.annualRentalIncome).toBe(0);
      expect(result.current.results.netAnnualIncome).toBeLessThan(0);
    });

    it('should handle 100% occupancy rate', () => {
      const { result } = renderHook(() => useROICalculator());

      act(() => {
        result.current.updateInput('occupancyRate', 100);
      });

      // 2,500 * 12 * 100% = 30,000
      expect(result.current.results.annualRentalIncome).toBe(30000);
    });

    it('should handle 0% appreciation', () => {
      const { result } = renderHook(() => useROICalculator());

      act(() => {
        result.current.updateInput('annualAppreciation', 0);
      });

      expect(result.current.results.annualAppreciationAmount).toBe(0);
      expect(result.current.results.projectedValue5Years).toBe(250000);
    });

    it('should handle negative net income (expenses > rental income)', () => {
      const { result } = renderHook(() => useROICalculator());

      act(() => {
        result.current.updateInput('monthlyMaintenance', 3000);
      });

      // Very high maintenance should result in negative net income
      expect(result.current.results.netAnnualIncome).toBeLessThan(0);
    });
  });

  describe('Formatting Functions', () => {
    it('should format currency correctly', () => {
      const { result } = renderHook(() => useROICalculator());

      expect(result.current.formatCurrency(250000)).toBe('$250,000');
      expect(result.current.formatCurrency(1234.56)).toBe('$1,235');
      expect(result.current.formatCurrency(0)).toBe('$0');
    });

    it('should format percentage correctly', () => {
      const { result } = renderHook(() => useROICalculator());

      expect(result.current.formatPercentage(39.8)).toBe('39.8%');
      expect(result.current.formatPercentage(19.789)).toBe('19.8%');
      expect(result.current.formatPercentage(0)).toBe('0.0%');
    });
  });

  describe('Realistic Investment Scenarios', () => {
    it('should calculate ROI for a typical luxury condo investment', () => {
      const { result } = renderHook(() => useROICalculator());

      // Typical Ocean Paradise condo scenario
      act(() => {
        result.current.updateInput('propertyValue', 450000);
        result.current.updateInput('downPaymentPercent', 35);
        result.current.updateInput('monthlyRent', 3600);
        result.current.updateInput('annualAppreciation', 7);
        result.current.updateInput('occupancyRate', 90);
        result.current.updateInput('managementFeePercent', 30);
        result.current.updateInput('monthlyMaintenance', 350);
      });

      // Initial investment: 450,000 * 35% = 157,500
      expect(result.current.results.initialInvestment).toBe(157500);

      // Annual rental: 3,600 * 12 * 90% = 38,880
      expect(result.current.results.annualRentalIncome).toBe(38880);

      // Appreciation: 450,000 * 7% = 31,500
      expect(result.current.results.annualAppreciationAmount).toBeCloseTo(31500, 0);

      // Management: 38,880 * 30% = 11,664
      // Maintenance: 350 * 12 = 4,200
      // Total expenses: 15,864
      expect(result.current.results.annualExpenses).toBe(15864);

      // Net income: 38,880 - 15,864 = 23,016
      expect(result.current.results.netAnnualIncome).toBe(23016);

      // ROI should be positive and healthy (around 34.6%)
      expect(result.current.results.roiPercentage).toBeGreaterThan(30);
      expect(result.current.results.roiPercentage).toBeLessThan(40);
    });

    it('should calculate ROI for a conservative investment', () => {
      const { result } = renderHook(() => useROICalculator());

      act(() => {
        result.current.updateInput('propertyValue', 200000);
        result.current.updateInput('downPaymentPercent', 50);
        result.current.updateInput('monthlyRent', 1600);
        result.current.updateInput('annualAppreciation', 3);
        result.current.updateInput('occupancyRate', 75);
        result.current.updateInput('managementFeePercent', 35);
        result.current.updateInput('monthlyMaintenance', 200);
      });

      // Conservative scenario should still produce positive returns
      expect(result.current.results.netAnnualIncome).toBeGreaterThan(0);
      expect(result.current.results.roiPercentage).toBeGreaterThan(0);
    });

    it('should calculate ROI for an aggressive high-appreciation scenario', () => {
      const { result } = renderHook(() => useROICalculator());

      act(() => {
        result.current.updateInput('propertyValue', 750000);
        result.current.updateInput('downPaymentPercent', 25);
        result.current.updateInput('monthlyRent', 6000);
        result.current.updateInput('annualAppreciation', 10);
        result.current.updateInput('occupancyRate', 95);
        result.current.updateInput('managementFeePercent', 25);
        result.current.updateInput('monthlyMaintenance', 500);
      });

      // High appreciation scenario
      // Appreciation: 750,000 * 10% = 75,000
      expect(result.current.results.annualAppreciationAmount).toBe(75000);

      // High ROI expected (likely > 50%)
      expect(result.current.results.roiPercentage).toBeGreaterThan(50);

      // 5-year value should be significantly higher
      // 750,000 * (1.10)^5 = 1,207,881.25
      expect(result.current.results.projectedValue5Years).toBeCloseTo(1207881.25, -1);
    });
  });
});
