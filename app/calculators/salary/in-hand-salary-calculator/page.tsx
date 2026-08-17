import type { Metadata } from "next";
import InHandSalaryWidget from "@/components/calculators/InHandSalaryWidget";
import ExplanationSection from "@/components/calculators/ExplanationSection";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "In-Hand Salary Calculator",
  description:
    "Estimate your monthly take-home salary from your annual CTC, after PF, professional tax, and income tax.",
  alternates: {
    canonical: "/calculators/salary/in-hand-salary-calculator",
  },
};

const FAQS = [
  {
    question: "Why is my in-hand salary so much lower than my CTC?",
    answer:
      "CTC includes employer PF contributions, gratuity provisions, and other components that don't reach your bank account each month, plus deductions like employee PF and income tax.",
  },
  {
    question: "Does this account for the Old Tax Regime?",
    answer:
      "No, this uses the New Tax Regime for the income tax component, since it's now the default for most taxpayers.",
  },
  {
    question: "Can two people with the same CTC have different in-hand pay?",
    answer:
      "Yes — CTC structure (basic percentage, allowances, bonus components) varies by company, so identical CTCs can result in different take-home amounts.",
  },
];

export default function InHandSalaryCalculatorPage() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Salary", href: "/calculators/salary" },
            { label: "In-Hand Salary Calculator" },
          ]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          In-Hand Salary Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Estimate your actual monthly take-home pay from your CTC offer.
        </p>

        <div className="mt-10">
          <InHandSalaryWidget />
        </div>

        <div className="mt-16">
          <ExplanationSection
            title="What is an In-Hand Salary Calculator?"
            paragraphs={[
              "Your CTC (Cost to Company) is not what lands in your bank account — it includes components like the employer's PF contribution that never reach you as cash. This calculator estimates your real monthly take-home pay after PF, professional tax, and income tax.",
              "This is especially useful when comparing job offers, since two offers with the same CTC can result in meaningfully different take-home pay depending on their salary structure.",
            ]}
            sideTitle="Why CTC Isn't Your Take-Home"
            sideItems={[
              "Employer's PF contribution is part of your CTC but never reaches your bank account.",
              "Employee PF, professional tax, and income tax are all deducted before you're paid.",
              "The exact numbers vary by company — this is a standard-assumption estimate.",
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
