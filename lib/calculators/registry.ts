import type { LucideIcon } from "lucide-react";
import {
  TrendingUp,
  PenLine,
  Coins,
  Landmark,
  PiggyBank,
  Percent,
  Home,
  Wallet,
  Car,
  HandCoins,
  Receipt,
  FileText,
  ReceiptText,
  IndianRupee,
  Layers,
  Target,
  Flame,
} from "lucide-react";

export type CalculatorCategory =
  | "investment"
  | "loan"
  | "tax"
  | "salary"
  | "retirement";

export type CalculatorMeta = {
  slug: string;
  category: CalculatorCategory;
  title: string;
  shortDescription: string;
  icon: LucideIcon;
};

export const CATEGORIES: Record<
  CalculatorCategory,
  { title: string; description: string }
> = {
  investment: {
    title: "Investment",
    description:
      "Model SIPs, lumpsum investments, PPF, FDs, and recurring deposits to see how your money can grow.",
  },
  loan: {
    title: "Loan",
    description:
      "Work out EMIs and prepayment savings for home, personal, and car loans.",
  },
  tax: {
    title: "Tax",
    description:
      "Estimate income tax, HRA exemption, and GST under current Indian tax rules.",
  },
  salary: {
    title: "Salary",
    description:
      "Break down your CTC into take-home pay and understand where your salary actually goes.",
  },
  retirement: {
    title: "Retirement",
    description:
      "Plan how much you need to retire comfortably — or retire early.",
  },
};

export const CALCULATORS: CalculatorMeta[] = [
  // Investment
  {
    slug: "sip-calculator",
    category: "investment",
    title: "SIP Calculator",
    shortDescription: "Project the future value of a monthly SIP investment.",
    icon: TrendingUp,
  },
  {
    slug: "step-up-sip-calculator",
    category: "investment",
    title: "Step-up SIP Calculator",
    shortDescription:
      "Model a SIP that increases every year with your income.",
    icon: PenLine,
  },
  {
    slug: "lumpsum-calculator",
    category: "investment",
    title: "Lumpsum Calculator",
    shortDescription: "Calculate the future value of a one-time investment.",
    icon: Coins,
  },
  {
    slug: "cagr-calculator",
    category: "investment",
    title: "CAGR Calculator",
    shortDescription:
      "Find the annualized growth rate between two investment values.",
    icon: TrendingUp,
  },
  {
    slug: "swp-calculator",
    category: "investment",
    title: "SWP Calculator",
    shortDescription: "See how long a corpus lasts under regular withdrawals.",
    icon: Wallet,
  },
  {
    slug: "ppf-calculator",
    category: "investment",
    title: "PPF Calculator",
    shortDescription: "Project your Public Provident Fund maturity value.",
    icon: Landmark,
  },
  {
    slug: "fd-calculator",
    category: "investment",
    title: "FD Calculator",
    shortDescription:
      "Calculate fixed deposit maturity value with quarterly compounding.",
    icon: PiggyBank,
  },
  {
    slug: "rd-calculator",
    category: "investment",
    title: "RD Calculator",
    shortDescription: "Estimate the maturity value of a recurring deposit.",
    icon: Coins,
  },
  {
    slug: "compound-interest-calculator",
    category: "investment",
    title: "Compound Interest Calculator",
    shortDescription:
      "See how principal grows under any compounding frequency.",
    icon: Percent,
  },

  // Loan
  {
    slug: "home-loan-emi-calculator",
    category: "loan",
    title: "Home Loan EMI Calculator",
    shortDescription:
      "Calculate your monthly home loan EMI and total interest.",
    icon: Home,
  },
  {
    slug: "home-loan-prepayment-calculator",
    category: "loan",
    title: "Home Loan Prepayment Calculator",
    shortDescription:
      "See how much interest a lump-sum prepayment can save.",
    icon: HandCoins,
  },
  {
    slug: "personal-loan-emi-calculator",
    category: "loan",
    title: "Personal Loan EMI Calculator",
    shortDescription: "Calculate your monthly personal loan EMI.",
    icon: Wallet,
  },
  {
    slug: "car-loan-emi-calculator",
    category: "loan",
    title: "Car Loan EMI Calculator",
    shortDescription: "Calculate your monthly car loan EMI.",
    icon: Car,
  },

  // Tax
  {
    slug: "income-tax-calculator",
    category: "tax",
    title: "Income Tax Calculator",
    shortDescription: "Estimate your income tax under the new tax regime.",
    icon: Receipt,
  },
  {
    slug: "hra-exemption-calculator",
    category: "tax",
    title: "HRA Exemption Calculator",
    shortDescription: "Calculate how much of your HRA is tax-exempt.",
    icon: FileText,
  },
  {
    slug: "gst-calculator",
    category: "tax",
    title: "GST Calculator",
    shortDescription: "Add or remove GST from any amount.",
    icon: ReceiptText,
  },

  // Salary
  {
    slug: "in-hand-salary-calculator",
    category: "salary",
    title: "In-Hand Salary Calculator",
    shortDescription: "Estimate your monthly take-home pay from your CTC.",
    icon: IndianRupee,
  },
  {
    slug: "ctc-calculator",
    category: "salary",
    title: "CTC Calculator",
    shortDescription: "Break your CTC down into its individual components.",
    icon: Layers,
  },

  // Retirement
  {
    slug: "retirement-corpus-calculator",
    category: "retirement",
    title: "Retirement Corpus Calculator",
    shortDescription:
      "Find out how much you need saved to retire comfortably.",
    icon: Target,
  },
  {
    slug: "fire-calculator",
    category: "retirement",
    title: "FIRE Calculator",
    shortDescription:
      "See how many years until you reach financial independence.",
    icon: Flame,
  },
];

export const getCalculatorsByCategory = (category: CalculatorCategory) =>
  CALCULATORS.filter((c) => c.category === category);

export const getCalculatorPath = (calc: Pick<CalculatorMeta, "category" | "slug">) =>
  `/calculators/${calc.category}/${calc.slug}`;

export const getCategoryPath = (category: CalculatorCategory) =>
  `/calculators/${category}`;
