import type { Metadata } from "next";
import LumpsumWidget from "@/components/calculators/LumpsumWidget";
import ExplanationSection from "@/components/calculators/ExplanationSection";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Lumpsum Calculator",
  description:
    "Calculate the future value of a one-time lumpsum investment. See how compounding grows a single upfront amount over time.",
  alternates: {
    canonical: "/calculators/investment/lumpsum-calculator",
  },
};

const FAQS = [
  {
    question: "When should I choose Lumpsum over SIP?",
    answer:
      "Lumpsum works well when you have a large surplus available and markets are at a relatively low valuation, letting the whole amount compound from day one.",
  },
  {
    question: "Is Lumpsum riskier than SIP?",
    answer:
      "It can be, since the entire amount is exposed to market movement from the start rather than being spread across multiple entry points like a SIP.",
  },
  {
    question: "Can I switch between SIP and Lumpsum?",
    answer:
      "Yes — many investors use both: a SIP for regular monthly investing, and Lumpsum for one-off amounts like a bonus or windfall.",
  },
];

export default function LumpsumCalculatorPage() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Investment", href: "/calculators/investment" },
            { label: "Lumpsum Calculator" },
          ]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          Lumpsum Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Calculate the future value of a single, one-time investment over a
          specific duration.
        </p>

        <div className="mt-10">
          <LumpsumWidget />
        </div>

        <div className="mt-16">
          <ExplanationSection
            title="What is a Lumpsum Calculator?"
            paragraphs={[
              "A Lumpsum calculator estimates the future value of a single, one-time investment left to grow through compound interest over a chosen period.",
              "Unlike a SIP, the full amount is invested upfront, so it has the maximum possible time in the market to compound — but it's also fully exposed to market timing from day one.",
            ]}
            sideTitle="How Compounding Works Here"
            sideItems={[
              "Returns are calculated on the full principal from year one.",
              "Longer durations amplify the effect of compounding dramatically.",
              "Best suited for surplus funds you won't need in the short term.",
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
