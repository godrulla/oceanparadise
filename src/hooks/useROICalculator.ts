'use client';

import { useState, useCallback, useMemo } from 'react';

interface ROIInputs {
  propertyValue: number;
  downPaymentPercent: number;
  monthlyRent: number;
  annualAppreciation: number;
  occupancyRate: number;
  managementFeePercent: number;
  monthlyMaintenance: number;
}

interface ROIResults {
  initialInvestment: number;
  annualRentalIncome: number;
  annualAppreciationAmount: number;
  annualExpenses: number;
  netAnnualIncome: number;
  totalAnnualReturn: number;
  roiPercentage: number;
  cashOnCashReturn: number;
  projectedValue5Years: number;
  totalReturn5Years: number;
}

export const useROICalculator = () => {
  const [inputs, setInputs] = useState<ROIInputs>({
    propertyValue: 250000,
    downPaymentPercent: 30,
    monthlyRent: 2500,
    annualAppreciation: 6,
    occupancyRate: 85,
    managementFeePercent: 30,
    monthlyMaintenance: 250
  });

  const updateInput = useCallback((field: keyof ROIInputs, value: number) => {
    setInputs(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);

  const results: ROIResults = useMemo(() => {
    const initialInvestment = inputs.propertyValue * (inputs.downPaymentPercent / 100);
    
    // Annual rental income (accounting for occupancy rate)
    const grossAnnualRent = inputs.monthlyRent * 12;
    const adjustedAnnualRent = grossAnnualRent * (inputs.occupancyRate / 100);
    
    // Annual expenses
    const managementFees = adjustedAnnualRent * (inputs.managementFeePercent / 100);
    const maintenance = inputs.monthlyMaintenance * 12; // Fixed monthly maintenance fee
    const annualExpenses = managementFees + maintenance;
    
    // Net annual income
    const netAnnualIncome = adjustedAnnualRent - annualExpenses;
    
    // Property appreciation
    const annualAppreciationAmount = inputs.propertyValue * (inputs.annualAppreciation / 100);
    
    // Total returns
    const totalAnnualReturn = netAnnualIncome + annualAppreciationAmount;
    const roiPercentage = (totalAnnualReturn / initialInvestment) * 100;
    const cashOnCashReturn = (netAnnualIncome / initialInvestment) * 100;
    
    // 5-year projections
    const projectedValue5Years = inputs.propertyValue * Math.pow(1 + inputs.annualAppreciation / 100, 5);
    const totalRentalIncome5Years = netAnnualIncome * 5;
    const totalAppreciation5Years = projectedValue5Years - inputs.propertyValue;
    const totalReturn5Years = totalRentalIncome5Years + totalAppreciation5Years;
    
    return {
      initialInvestment,
      annualRentalIncome: adjustedAnnualRent,
      annualAppreciationAmount,
      annualExpenses,
      netAnnualIncome,
      totalAnnualReturn,
      roiPercentage,
      cashOnCashReturn,
      projectedValue5Years,
      totalReturn5Years
    };
  }, [inputs]);

  const formatCurrency = useCallback((amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  }, []);

  const formatPercentage = useCallback((percent: number): string => {
    return `${percent.toFixed(1)}%`;
  }, []);

  return {
    inputs,
    updateInput,
    results,
    formatCurrency,
    formatPercentage
  };
};