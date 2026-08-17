import type { Metadata } from "next";
import HRAExemptionWidget from "@/components/calculators/HRAExemptionWidget";
import ExplanationSection from "@/components/calculators/ExplanationSection";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "HRA Exemption Calculator",
  description:
    "Calculate how much of your House Rent Allowance is exempt from income tax.",
  alternates: {
    canonical: "/calculators/tax/hra-exemption-calculator",
  },
};

const FAQS = [
  {
    question: "Which cities count as 'metro' for HRA purposes?",
    answer:
      "Delhi, Mumbai, Kolkata, and Chennai are treated as metro cities for HRA exemption; all other cities use the non-metro 40% rate.",
  },
  {
    question: "Can I claim HRA exemption under the New Tax Regime?",
    answer:
      "No — HRA exemption is only available under the Old Tax Regime. If you've opted for the New Regime, this exemption doesn't apply.",
  },
  {
    question: "Do I need rent receipts to claim this?",
    answer:
      "Yes, most employers require rent receipts (and a PAN for rent above a threshold) to process the HRA exemption in your payroll.",
  },
];

export default function HRAExemptionCalculatorPage() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Tax", href: "/calculators/tax" },
            { label: "HRA Exemption Calculator" },
          ]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          HRA Exemption Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Calculate how much of your HRA is tax-exempt based on your salary,
          rent, and city.
        </p>

        <div className="mt-10">
          <HRAExemptionWidget />
        </div>

        <div className="mt-16">
          <ExplanationSection
            title="What is an HRA Exemption Calculator?"
            paragraphs={[
              "House Rent Allowance (HRA) is a salary component that's partly or fully tax-exempt if you pay rent, under the Old Tax Regime. The exempt amount is the least of three values: your actual HRA received, your rent paid minus 10% of basic salary, or 50%/40% of basic salary depending on whether you live in a metro or non-metro city.",
              "This calculator applies that exact rule so you can see how much of your HRA is exempt and how much remains taxable.",
            ]}
            sideTitle="The Three-Way Comparison"
            sideItems={[
              "Actual HRA received from your employer.",
              "Rent paid minus 10% of your basic salary.",
              "50% of basic (metro cities) or 40% of basic (non-metro cities).",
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
