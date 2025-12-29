
import { CalcMode, Frequency, CalculatorState } from './types';

export const DEFAULT_STATE: CalculatorState = {
  initialDeposit: 10000,
  monthlyContribution: 500,
  durationYears: 30,
  annualReturn: 7,
  targetAmount: 1000000,
  compoundFrequency: Frequency.MONTHLY,
  contributionFrequency: Frequency.MONTHLY,
  annualContributionIncrease: 0,
  inflationRate: 3,
  contributionTiming: 'END'
};

export const COLOR_PALETTE = {
  primary: '#1E40AF', // Deep Blue
  accent: '#10B981',  // Emerald Green
  principal: '#3B82F6', // Blue-500
  interest: '#10B981',  // Emerald-500
  inflation: '#EF4444', // Red-500
};
