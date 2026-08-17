import { calculateEMI } from "./emi";

export type PrepaymentResult = {
  emi: number;
  originalTenureMonths: number;
  newTenureMonths: number;
  tenureReducedMonths: number;
  originalTotalInterest: number;
  newTotalInterest: number;
  interestSaved: number;
};

// Models the common "keep EMI the same, shorten the tenure" prepayment strategy.
export function calculateLoanPrepayment(
  outstandingPrincipal: number,
  annualRatePercent: number,
  remainingYears: number,
  prepaymentAmount: number
): PrepaymentResult {
  const monthlyRate = annualRatePercent / 12 / 100;
  const originalTenureMonths = remainingYears * 12;

  const { emi, totalInterest: originalTotalInterest } = calculateEMI(
    outstandingPrincipal,
    annualRatePercent,
    remainingYears
  );

  const newPrincipal = Math.max(0, outstandingPrincipal - prepaymentAmount);

  let newTenureMonths = 0;
  if (newPrincipal > 0 && monthlyRate > 0) {
    const ratio = (newPrincipal * monthlyRate) / emi;
    newTenureMonths =
      ratio >= 1
        ? originalTenureMonths
        : -Math.log(1 - ratio) / Math.log(1 + monthlyRate);
  }

  const newTotalInterest = emi * newTenureMonths - newPrincipal;
  const tenureReducedMonths = Math.max(0, originalTenureMonths - newTenureMonths);
  const interestSaved = Math.max(0, originalTotalInterest - newTotalInterest);

  return {
    emi,
    originalTenureMonths,
    newTenureMonths,
    tenureReducedMonths,
    originalTotalInterest,
    newTotalInterest,
    interestSaved,
  };
}
