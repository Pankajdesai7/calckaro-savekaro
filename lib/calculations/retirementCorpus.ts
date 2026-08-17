export type RetirementCorpusResult = {
  yearsToRetirement: number;
  yearsInRetirement: number;
  futureMonthlyExpense: number;
  requiredCorpus: number;
};

export function calculateRetirementCorpus(
  currentAge: number,
  retirementAge: number,
  lifeExpectancy: number,
  currentMonthlyExpense: number,
  inflationPercent: number,
  postRetirementReturnPercent: number
): RetirementCorpusResult {
  const yearsToRetirement = Math.max(0, retirementAge - currentAge);
  const yearsInRetirement = Math.max(0, lifeExpectancy - retirementAge);

  const futureMonthlyExpense =
    currentMonthlyExpense *
    Math.pow(1 + inflationPercent / 100, yearsToRetirement);

  const realAnnualRate =
    (1 + postRetirementReturnPercent / 100) / (1 + inflationPercent / 100) - 1;
  const realMonthlyRate = realAnnualRate / 12;
  const monthsInRetirement = yearsInRetirement * 12;

  const requiredCorpus =
    realMonthlyRate === 0
      ? futureMonthlyExpense * monthsInRetirement
      : futureMonthlyExpense *
        ((1 - Math.pow(1 + realMonthlyRate, -monthsInRetirement)) /
          realMonthlyRate) *
        (1 + realMonthlyRate);

  return {
    yearsToRetirement,
    yearsInRetirement,
    futureMonthlyExpense,
    requiredCorpus,
  };
}
