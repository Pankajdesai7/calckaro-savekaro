import type { Metadata } from "next";
import RDWidget from "@/components/calculators/RDWidget";
import ExplanationSection from "@/components/calculators/ExplanationSection";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "RD Calculator",
  description:
    "Estimate the maturity value of a recurring deposit based on your monthly deposit, interest rate, and tenure.",
  alternates: {
    canonical: "/calculators/investment/rd-calculator",
  },
};

const FAQS = [
  {
    question: "Is RD interest taxable?",
    answer:
      "Yes, RD interest is fully taxable at your income tax slab rate, same as FD interest.",
  },
  {
    question: "Can I miss a monthly RD installment?",
    answer:
      "Most banks charge a small penalty for missed installments; check your specific RD's terms.",
  },
  {
    question: "What's the usual RD tenure?",
    answer:
      "RDs are commonly offered for tenures between 6 months and 10 years.",
  },
];

export default function RDCalculatorPage() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Investment", href: "/calculators/investment" },
            { label: "RD Calculator" },
          ]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          RD Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Estimate how much your monthly recurring deposit will be worth at
          maturity.
        </p>

        <div className="mt-10">
          <RDWidget />
        </div>

        <div className="mt-16">
          <ExplanationSection
            title="What is an RD Calculator?"
            paragraphs={[
              "A Recurring Deposit (RD) lets you invest a fixed amount every month with a bank, earning a fixed interest rate for a set tenure — a disciplined way to build savings without needing a lump sum upfront.",
              "This calculator estimates your RD maturity value using monthly compounding. Note that most Indian banks actually compound RD interest quarterly, so your real payout may differ slightly from this estimate — always confirm the exact figure with your bank.",
            ]}
            sideTitle="Why Use an RD"
            sideItems={[
              "Builds a savings habit through fixed monthly deposits.",
              "Interest rates are typically comparable to fixed deposits.",
              "A safe, low-risk option for short-to-medium term goals.",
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
