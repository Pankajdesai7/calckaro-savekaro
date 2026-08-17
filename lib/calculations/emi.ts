export type EMIResult = {
  emi: number;
  totalPayment: number;
  totalInterest: number;
};

export function calculateEMI(
  principal: number,
  annualRatePercent: number,
  years: number
): EMIResult {
  const monthlyRate = annualRatePercent / 12 / 100;
  const months = years * 12;

  const emi =
    monthlyRate === 0
      ? principal / months
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;

  return { emi, totalPayment, totalInterest };
}
