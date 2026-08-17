import type { SIPResult } from "./sip";

export function calculatePPF(
  yearlyInvestment: number,
  annualRatePercent: number,
  years: number
): SIPResult {
  const r = annualRatePercent / 100;
  const investedAmount = yearlyInvestment * years;

  const totalValue =
    r === 0
      ? investedAmount
      : yearlyInvestment * ((Math.pow(1 + r, years) - 1) / r) * (1 + r);

  const estimatedReturns = totalValue - investedAmount;
  const wealthGainPercent =
    totalValue === 0 ? 0 : (estimatedReturns / totalValue) * 100;

  return { investedAmount, estimatedReturns, totalValue, wealthGainPercent };
}
