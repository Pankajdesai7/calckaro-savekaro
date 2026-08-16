export type SIPResult = {
  investedAmount: number;
  estimatedReturns: number;
  totalValue: number;
  wealthGainPercent: number;
};

export function calculateSIP(
  monthlyInvestment: number,
  annualRatePercent: number,
  years: number
): SIPResult {
  const monthlyRate = annualRatePercent / 12 / 100;
  const months = years * 12;

  const investedAmount = monthlyInvestment * months;

  const totalValue =
    monthlyRate === 0
      ? investedAmount
      : monthlyInvestment *
        ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
        (1 + monthlyRate);

  const estimatedReturns = totalValue - investedAmount;
  const wealthGainPercent =
    totalValue === 0 ? 0 : (estimatedReturns / totalValue) * 100;

  return { investedAmount, estimatedReturns, totalValue, wealthGainPercent };
}
