import type { Metadata } from "next";
import RetirementCorpusWidget from "@/components/calculators/RetirementCorpusWidget";
import ExplanationSection from "@/components/calculators/ExplanationSection";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Retirement Corpus Calculator",
  description:
    "Calculate how much you need saved by retirement to sustain your expenses, adjusted for inflation.",
  alternates: {
    canonical: "/calculators/retirement/retirement-corpus-calculator",
  },
};

const FAQS = [
  {
    question: "How is this different from a simple savings target?",
    answer:
      "It explicitly accounts for inflation eroding your expenses' purchasing power and for your corpus continuing to earn returns throughout retirement, both of which a flat 'save X amount' target usually misses.",
  },
  {
    question: "What return rate should I assume for post-retirement?",
    answer:
      "A more conservative rate than your pre-retirement portfolio is typical, since retirement portfolios usually shift toward safer, lower-return assets.",
  },
  {
    question: "Does this account for a pension or other income in retirement?",
    answer:
      "No — this calculates the corpus needed to fund 100% of your expenses. If you'll have pension or rental income, your actual required corpus would be lower.",
  },
];

export default function RetirementCorpusCalculatorPage() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Retirement", href: "/calculators/retirement" },
            { label: "Retirement Corpus Calculator" },
          ]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          Retirement Corpus Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Find out how large a retirement corpus you need, adjusted for
          inflation and how long it must last.
        </p>

        <div className="mt-10">
          <RetirementCorpusWidget />
        </div>

        <div className="mt-16">
          <ExplanationSection
            title="What is a Retirement Corpus Calculator?"
            paragraphs={[
              "Your retirement corpus needs to cover expenses that are both higher than today (due to inflation) and required for potentially decades after you stop earning. This calculator projects your future monthly expenses at retirement, then works out the corpus needed to sustain them for your expected years in retirement.",
              "It accounts for the fact that your corpus keeps earning returns even during retirement — so you don't need to save the full sum of all future expenses, just enough that returns and withdrawals balance out over your retirement years.",
            ]}
            sideTitle="Why Inflation Matters So Much"
            sideItems={[
              "₹50,000/month today could need to be ₹2,00,000+/month in 25 years at typical inflation.",
              "Underestimating inflation is one of the most common retirement planning mistakes.",
              "The 'real rate of return' (return minus inflation) is what actually determines how far your corpus stretches.",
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
