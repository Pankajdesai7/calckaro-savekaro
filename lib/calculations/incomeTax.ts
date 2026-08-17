export type IncomeTaxResult = {
  taxableIncome: number;
  taxBeforeCess: number;
  cess: number;
  totalTax: number;
  effectiveRate: number;
  inHandAnnual: number;
};

// New Tax Regime slabs, FY 2025-26. Tax law changes with each Union Budget —
// verify current slabs before relying on this for real filing decisions.
const SLABS = [
  { upTo: 400000, rate: 0 },
  { upTo: 800000, rate: 5 },
  { upTo: 1200000, rate: 10 },
  { upTo: 1600000, rate: 15 },
  { upTo: 2000000, rate: 20 },
  { upTo: 2400000, rate: 25 },
  { upTo: Infinity, rate: 30 },
];

const STANDARD_DEDUCTION = 75000;
const REBATE_THRESHOLD = 1200000; // Sec 87A: nil tax if taxable income <= ₹12L

export function calculateIncomeTax(annualGrossIncome: number): IncomeTaxResult {
  const taxableIncome = Math.max(0, annualGrossIncome - STANDARD_DEDUCTION);

  let tax = 0;
  let lower = 0;
  for (const slab of SLABS) {
    if (taxableIncome <= lower) break;
    const taxableInSlab = Math.min(taxableIncome, slab.upTo) - lower;
    tax += taxableInSlab * (slab.rate / 100);
    lower = slab.upTo;
  }

  const taxBeforeCess = taxableIncome <= REBATE_THRESHOLD ? 0 : tax;
  const cess = taxBeforeCess * 0.04;
  const totalTax = taxBeforeCess + cess;
  const effectiveRate =
    annualGrossIncome === 0 ? 0 : (totalTax / annualGrossIncome) * 100;
  const inHandAnnual = annualGrossIncome - totalTax;

  return {
    taxableIncome,
    taxBeforeCess,
    cess,
    totalTax,
    effectiveRate,
    inHandAnnual,
  };
}
