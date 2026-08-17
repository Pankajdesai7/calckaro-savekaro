import type { Metadata } from "next";
import SWPWidget from "@/components/calculators/SWPWidget";
import ExplanationSection from "@/components/calculators/ExplanationSection";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "SWP Calculator",
  description:
    "Calculate how long your investment corpus lasts under a Systematic Withdrawal Plan, given your withdrawal amount and expected returns.",
  alternates: {
    canonical: "/calculators/investment/swp-calculator",
  },
};

const FAQS = [
  {
    question: "Can my SWP corpus run out before I expect?",
    answer:
      "Yes — if your monthly withdrawal exceeds what your expected returns can sustain, the calculator will show the corpus depleting before your target time period ends.",
  },
  {
    question: "Is SWP better than withdrawing a lump sum?",
    answer:
      "SWP lets the remaining balance continue earning returns and can be more tax-efficient than a single large withdrawal, but the right choice depends on your specific needs.",
  },
  {
    question: "Can I change my withdrawal amount later?",
    answer: "Yes, most mutual funds let you modify or stop an SWP at any time.",
  },
];

export default function SWPCalculatorPage() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Investment", href: "/calculators/investment" },
            { label: "SWP Calculator" },
          ]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          SWP Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          See how a lump sum grows or depletes as you withdraw a fixed
          amount every month.
        </p>

        <div className="mt-10">
          <SWPWidget />
        </div>

        <div className="mt-16">
          <ExplanationSection
            title="What is an SWP Calculator?"
            paragraphs={[
              "A Systematic Withdrawal Plan (SWP) lets you withdraw a fixed amount from an existing investment at regular intervals, while the remaining balance keeps earning returns. An SWP calculator projects whether your corpus can sustain your withdrawals for as long as you need it to, or whether it runs out early.",
              "This is commonly used by retirees drawing a regular “income” from a mutual fund investment, but it's equally useful for anyone testing whether a savings plan can support ongoing withdrawals.",
            ]}
            sideTitle="Things That Affect How Long It Lasts"
            sideItems={[
              "A higher withdrawal amount depletes the corpus faster, even at the same return rate.",
              "Returns that outpace your withdrawal rate can let the balance grow even while you withdraw.",
              "Small changes in expected return make a large difference over long withdrawal periods.",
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
