
import { useMemo } from 'react';
import { CalculatorState, CalculationResult, YearData, CalcMode, Frequency } from '../types';

export const useWealthCalculator = (state: CalculatorState, mode: CalcMode): CalculationResult => {
  return useMemo(() => {
    const {
      initialDeposit,
      monthlyContribution,
      durationYears,
      annualReturn,
      targetAmount,
      compoundFrequency,
      contributionFrequency,
      annualContributionIncrease,
      inflationRate,
      contributionTiming
    } = state;

    const r = annualReturn / 100;
    const i = inflationRate / 100;
    const g = annualContributionIncrease / 100;

    // We calculate year by year to handle annual contribution increases accurately
    let currentBalance = initialDeposit;
    let totalPrincipal = initialDeposit;
    let totalInterest = 0;
    const yearlyBreakdown: YearData[] = [];

    // Monthly baseline contribution
    let currentMonthlyContrib = monthlyContribution;

    // Loop for Growth Mode
    for (let year = 1; year <= (mode === CalcMode.TIME ? 100 : durationYears); year++) {
      let yearlyInterest = 0;
      let yearlyContribution = 0;

      // Compound n times per year
      const periodsPerYear = 12; // Internal logic works best with monthly stepping
      for (let month = 1; month <= periodsPerYear; month++) {
        const periodicRate = r / 12;
        
        if (contributionTiming === 'BEGINNING') {
          currentBalance += currentMonthlyContrib;
          yearlyContribution += currentMonthlyContrib;
          totalPrincipal += currentMonthlyContrib;
        }

        const interestThisMonth = currentBalance * periodicRate;
        currentBalance += interestThisMonth;
        yearlyInterest += interestThisMonth;
        totalInterest += interestThisMonth;

        if (contributionTiming === 'END') {
          currentBalance += currentMonthlyContrib;
          yearlyContribution += currentMonthlyContrib;
          totalPrincipal += currentMonthlyContrib;
        }
      }

      const inflationAdjusted = currentBalance / Math.pow(1 + i, year);

      yearlyBreakdown.push({
        year,
        principal: totalPrincipal,
        interest: totalInterest,
        balance: currentBalance,
        inflationAdjusted,
        annualContribution: yearlyContribution
      });

      // Increase monthly contribution for next year
      currentMonthlyContrib *= (1 + g);

      // Check for Time Mode target
      if (mode === CalcMode.TIME && currentBalance >= targetAmount) {
        break;
      }
    }

    // Secondary logic for Goal Mode (Required Contribution)
    // We use a simplified PMT formula for the estimate then can refine
    let requiredMonthly = 0;
    if (mode === CalcMode.GOAL) {
      const totalPeriods = durationYears * 12;
      const ratePerPeriod = r / 12;
      const fvContribution = targetAmount - initialDeposit * Math.pow(1 + ratePerPeriod, totalPeriods);
      
      if (ratePerPeriod === 0) {
        requiredMonthly = fvContribution / totalPeriods;
      } else {
        // PMT = FV / [((1+r)^n - 1) / r]
        requiredMonthly = fvContribution / ((Math.pow(1 + ratePerPeriod, totalPeriods) - 1) / ratePerPeriod);
      }
    }

    return {
      finalBalance: currentBalance,
      totalPrincipal,
      totalInterest,
      yearlyBreakdown,
      requiredMonthly: Math.max(0, requiredMonthly),
      requiredYears: mode === CalcMode.TIME ? yearlyBreakdown.length : durationYears
    };
  }, [state, mode]);
};
