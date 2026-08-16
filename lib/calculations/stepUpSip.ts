import type { SIPResult } from "./sip";

export function calculateStepUpSIP(
  initialMonthlyInvestment: number,
  annualStepUpPercent: number,
  annualRatePercent: number,
  years: number
): SIPResult {
  const monthlyRate = annualRatePercent / 12 / 100;

  let corpus = 0;
  let investedAmount = 0;
  let currentMonthlyInvestment = initialMonthlyInvestment;

  // The investment amount changes every year, so there's no single closed-form
  // formula like plain SIP — simulate month by month instead.
  for (let year = 0; year < years; year++) {
    if (year > 0) {
      currentMonthlyInvestment *= 1 + annualStepUpPercent / 100;
    }
    for (let month = 0; month < 12; month++) {
      corpus = corpus * (1 + monthlyRate) + currentMonthlyInvestment;
      investedAmount += currentMonthlyInvestment;
    }
  }

  const totalValue = corpus;
  const estimatedReturns = totalValue - investedAmount;
  const wealthGainPercent =
    totalValue === 0 ? 0 : (estimatedReturns / totalValue) * 100;

  return { investedAmount, estimatedReturns, totalValue, wealthGainPercent };
}
