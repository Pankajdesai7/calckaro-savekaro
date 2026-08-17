import type { Metadata } from "next";
import CAGRWidget from "@/components/calculators/CAGRWidget";
import ExplanationSection from "@/components/calculators/ExplanationSection";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "CAGR Calculator",
  description:
    "Calculate the Compound Annual Growth Rate (CAGR) between an initial and final investment value to evaluate historic performance.",
  alternates: {
    canonical: "/calculators/investment/cagr-calculator",
  },
};

const FAQS = [
  {
    question: "What's the difference between CAGR and absolute returns?",
    answer:
      "Absolute return is the total percentage gain over the whole period, with no regard for time. CAGR spreads that same growth into a single, smoothed annual rate, making different investments and time periods comparable.",
  },
  {
    question: "Can CAGR be negative?",
    answer:
      "Yes — if the final value is lower than the initial value, CAGR will be negative, reflecting an overall loss annualized across the period.",
  },
  {
    question: "Is CAGR the same as annualized return?",
    answer:
      "They're closely related — CAGR is a specific way of computing an annualized return assuming smooth, consistent compounding, ignoring year-to-year volatility.",
  },
];

export default function CAGRCalculatorPage() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Investment", href: "/calculators/investment" },
            { label: "CAGR Calculator" },
          ]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          CAGR Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Determine the Compound Annual Growth Rate to evaluate historic
          investment performance.
        </p>

        <div className="mt-10">
          <CAGRWidget />
        </div>

        <div className="mt-16">
          <ExplanationSection
            title="What is CAGR?"
            paragraphs={[
              "CAGR (Compound Annual Growth Rate) is the smoothed, annualized rate at which an investment would have grown if it had grown at a steady rate every year, rather than the actual bumpy year-to-year path it took.",
              "It's the standard way to compare the performance of different investments, funds, or time periods on a like-for-like basis.",
            ]}
            sideTitle="Why Use CAGR"
            sideItems={[
              "Smooths out volatile year-to-year swings into one comparable figure.",
              "Makes it easy to compare investments held for different durations.",
              "Widely used by funds and analysts to report historic performance.",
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
