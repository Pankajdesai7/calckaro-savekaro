export type FIREResult = {
  fireNumber: number;
  yearsToFire: number | null;
  fireAge: number | null;
};

const MAX_YEARS = 60;

export function calculateFIRE(
  currentAge: number,
  annualExpenses: number,
  withdrawalRatePercent: number,
  currentInvestments: number,
  monthlySavings: number,
  annualReturnPercent: number
): FIREResult {
  const fireNumber = annualExpenses / (withdrawalRatePercent / 100);
  const monthlyRate = annualReturnPercent / 12 / 100;

  let corpus = currentInvestments;

  if (corpus >= fireNumber) {
    return { fireNumber, yearsToFire: 0, fireAge: currentAge };
  }

  for (let month = 1; month <= MAX_YEARS * 12; month++) {
    corpus = corpus * (1 + monthlyRate) + monthlySavings;
    if (corpus >= fireNumber) {
      const years = month / 12;
      return { fireNumber, yearsToFire: years, fireAge: currentAge + years };
    }
  }

  return { fireNumber, yearsToFire: null, fireAge: null };
}
