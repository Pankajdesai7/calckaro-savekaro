import type { SIPResult } from "./sip";

export function calculateFD(
  principal: number,
  annualRatePercent: number,
  years: number
): SIPResult {
  const quarterlyRate = annualRatePercent / 4 / 100;
  const quarters = years * 4;

  const totalValue = principal * Math.pow(1 + quarterlyRate, quarters);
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
