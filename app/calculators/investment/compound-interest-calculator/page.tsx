import type { Metadata } from "next";
import CompoundInterestWidget from "@/components/calculators/CompoundInterestWidget";
import ExplanationSection from "@/components/calculators/ExplanationSection";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Compound Interest Calculator",
  description:
    "Calculate how a principal amount grows over time under any compounding frequency — annual, quarterly, or monthly.",
  alternates: {
    canonical: "/calculators/investment/compound-interest-calculator",
  },
};

const FAQS = [
  {
    question: "What's the difference between simple and compound interest?",
    answer:
      "Simple interest is calculated only on the principal. Compound interest is calculated on the principal plus all previously accumulated interest, so it grows faster over time.",
  },
  {
    question: "What compounding frequency do banks typically use?",
    answer:
      "It varies — FDs are commonly compounded quarterly, savings accounts often quarterly or monthly, and PPF compounds annually.",
  },
  {
    question: "Does a higher compounding frequency always mean significantly more returns?",
    answer:
      "It helps, but the effect is usually modest compared to increasing the rate or the time period — all three matter, but time and rate matter more.",
  },
];

export default function CompoundInterestCalculatorPage() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Investment", href: "/calculators/investment" },
            { label: "Compound Interest Calculator" },
          ]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          Compound Interest Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          See how your money grows under compound interest, at any
          compounding frequency.
        </p>

        <div className="mt-10">
          <CompoundInterestWidget />
        </div>

        <div className="mt-16">
          <ExplanationSection
            title="What is Compound Interest?"
            paragraphs={[
              "Compound interest is interest calculated on both your original principal and the interest that's already accumulated — meaning your money grows faster the longer it's left invested. This calculator lets you see the effect of principal, rate, time, and compounding frequency independently.",
              "The compounding frequency matters more than most people realize: the same rate compounded monthly yields more than the same rate compounded annually, because interest starts earning interest sooner.",
            ]}
            sideTitle="The Compounding Effect"
            sideItems={[
              "More frequent compounding (monthly vs. annual) yields a higher effective return at the same stated rate.",
              "Time is the single biggest lever — a longer horizon compounds far more than a higher rate.",
              "This is the same math underlying FDs, PPF, and most other fixed-return investments.",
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
