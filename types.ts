
export enum CalcMode {
  GROWTH = 'GROWTH',
  GOAL = 'GOAL',
  TIME = 'TIME'
}

export enum Frequency {
  DAILY = 365,
  WEEKLY = 52,
  BIWEEKLY = 26,
  MONTHLY = 12,
  QUARTERLY = 4,
  ANNUALLY = 1
}

export interface CalculatorState {
  initialDeposit: number;
  monthlyContribution: number;
  durationYears: number;
  annualReturn: number;
  targetAmount: number;
  // Advanced
  compoundFrequency: Frequency;
  contributionFrequency: Frequency;
  annualContributionIncrease: number;
  inflationRate: number;
  contributionTiming: 'BEGINNING' | 'END';
}

export interface YearData {
  year: number;
  principal: number;
  interest: number;
  balance: number;
  inflationAdjusted: number;
  annualContribution: number;
}

export interface CalculationResult {
  finalBalance: number;
  totalPrincipal: number;
  totalInterest: number;
  yearlyBreakdown: YearData[];
  requiredMonthly?: number;
  requiredYears?: number;
}
