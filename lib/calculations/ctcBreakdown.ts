export type CTCBreakdownResult = {
  basic: number;
  hra: number;
  employerPF: number;
  gratuity: number;
  otherAllowances: number;
};

export function calculateCTCBreakdown(annualCTC: number): CTCBreakdownResult {
  const basic = annualCTC * 0.5;
  const hra = basic * 0.5;
  const employerPF = basic * 0.12;
  const gratuity = basic * 0.0481;
  const otherAllowances = Math.max(
    0,
    annualCTC - basic - hra - employerPF - gratuity
  );

  return { basic, hra, employerPF, gratuity, otherAllowances };
}
