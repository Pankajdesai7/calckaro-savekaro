import type { Metadata } from "next";
import IncomeTaxWidget from "@/components/calculators/IncomeTaxWidget";
import ExplanationSection from "@/components/calculators/ExplanationSection";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Income Tax Calculator",
  description:
    "Estimate your income tax liability under India's New Tax Regime based on your annual income.",
  alternates: {
    canonical: "/calculators/tax/income-tax-calculator",
  },
};

const FAQS = [
  {
    question: "Is this the Old or New Tax Regime?",
    answer:
      "This calculator uses the New Tax Regime, which is now the default regime for most taxpayers and offers fewer deductions but generally lower rates.",
  },
  {
    question: "Do I pay any tax if my income is under ₹12 lakh?",
    answer:
      "Under the New Regime, the Section 87A rebate reduces tax to nil for taxable income up to ₹12,00,000 — though you may still need to file a return.",
  },
  {
    question: "Why does this not match my actual tax exactly?",
    answer:
      "This is an estimate based on standard assumptions (salaried income, standard deduction only). Additional deductions, other income sources, or regime changes can affect your actual liability — consult a CA for exact filing figures.",
  },
];

export default function IncomeTaxCalculatorPage() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Tax", href: "/calculators/tax" },
            { label: "Income Tax Calculator" },
          ]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          Income Tax Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Estimate your income tax under the New Tax Regime slabs.
        </p>

        <div className="mt-10">
          <IncomeTaxWidget />
        </div>

        <div className="mt-16">
          <ExplanationSection
            title="What is an Income Tax Calculator?"
            paragraphs={[
              "An income tax calculator estimates how much tax you owe based on your annual income, using the applicable tax slabs. This calculator uses India's New Tax Regime — the default regime for most taxpayers — including the standard deduction and the Section 87A rebate.",
              "Tax slabs and rebate thresholds are set in the Union Budget and can change every financial year, so treat this as a planning estimate, not a substitute for your actual tax filing.",
            ]}
            sideTitle="How New Regime Tax Works"
            sideItems={[
              "Income up to ₹12,00,000 (after standard deduction) is effectively tax-free due to the Section 87A rebate.",
              "Tax is calculated slab by slab — only the income within each slab is taxed at that slab's rate.",
              "A 4% Health & Education Cess applies on top of the calculated tax.",
            ]}
          />
        </div>

        <div className="mt-16">
          <h2 className="font-heading text-3xl font-bold text-foreground">
            Frequently Asked Questions
          </h2>
          <div className="mt-6">
            <FAQAccordion faqs={FAQS} />
          </div>
        </div>
      </div>

      <FAQSchema faqs={FAQS} />
    </div>
  );
}
