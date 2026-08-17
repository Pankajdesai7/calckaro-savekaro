export type SWPResult = {
  totalWithdrawn: number;
  finalBalance: number;
  monthsUntilDepleted: number | null;
};

export function calculateSWP(
  totalInvestment: number,
  monthlyWithdrawal: number,
  annualRatePercent: number,
  years: number
): SWPResult {
  const monthlyRate = annualRatePercent / 12 / 100;
  const months = years * 12;

  let balance = totalInvestment;
  let totalWithdrawn = 0;
  let monthsUntilDepleted: number | null = null;

  for (let month = 1; month <= months; month++) {
    balance = balance * (1 + monthlyRate) - monthlyWithdrawal;
    totalWithdrawn += monthlyWithdrawal;
    if (balance <= 0) {
      monthsUntilDepleted = month;
      balance = 0;
      break;
    }
  }

  return { totalWithdrawn, finalBalance: Math.max(0, balance), monthsUntilDepleted };
}
