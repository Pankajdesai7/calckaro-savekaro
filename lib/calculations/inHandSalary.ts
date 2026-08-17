import { calculateIncomeTax } from "./incomeTax";

export type InHandSalaryResult = {
  basic: number;
  employeePF: number;
  employerPF: number;
  grossCashSalary: number;
  professionalTax: number;
  incomeTax: number;
  inHandAnnual: number;
  inHandMonthly: number;
};

const PROFESSIONAL_TAX_ANNUAL = 2400; // Varies by state — flat estimate

// Standard industry assumptions (50% basic, 12% PF both sides) — actual
// structure varies by company. Flagged as an estimate in the page copy.
export function calculateInHandSalary(annualCTC: number): InHandSalaryResult {
  const basic = annualCTC * 0.5;
  const employeePF = basic * 0.12;
  const employerPF = basic * 0.12;
  const grossCashSalary = annualCTC - employerPF;

  const { totalTax: incomeTax } = calculateIncomeTax(grossCashSalary);

  const inHandAnnual =
    grossCashSalary - employeePF - PROFESSIONAL_TAX_ANNUAL - incomeTax;

  return {
    basic,
    employeePF,
    employerPF,
    grossCashSalary,
    professionalTax: PROFESSIONAL_TAX_ANNUAL,
    incomeTax,
    inHandAnnual,
    inHandMonthly: inHandAnnual / 12,
  };
}
