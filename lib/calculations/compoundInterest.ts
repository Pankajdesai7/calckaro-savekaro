import type { SIPResult } from "./sip";

export function calculateCompoundInterest(
  principal: number,
  annualRatePercent: number,
  years: number,
  compoundsPerYear: number
): SIPResult {
  const totalValue =
    principal *
    Math.pow(
      1 + annualRatePercent / 100 / compoundsPerYear,
      compoundsPerYear * years
    );
  const estimatedReturns = totalValue - principal;
  const wealthGainPercent =
    totalValue === 0 ? 0 : (estimatedReturns / totalValue) * 100;

  return {
    investedAmount: principal,
    estimatedReturns,
    totalValue,
    wealthGainPercent,
  };
}
