import type { SIPResult } from "./sip";

export function calculateLumpsum(
  principal: number,
  annualRatePercent: number,
  years: number
): SIPResult {
  const totalValue = principal * Math.pow(1 + annualRatePercent / 100, years);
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
