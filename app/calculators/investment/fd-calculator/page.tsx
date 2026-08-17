import type { Metadata } from "next";
import FDWidget from "@/components/calculators/FDWidget";
import ExplanationSection from "@/components/calculators/ExplanationSection";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "FD Calculator",
  description:
    "Calculate the maturity value of a fixed deposit with quarterly compounding, based on your deposit amount, interest rate, and tenure.",
  alternates: {
    canonical: "/calculators/investment/fd-calculator",
  },
};

const FAQS = [
  {
    question: "Is FD interest taxable?",
    answer:
      "Yes, FD interest is added to your taxable income and taxed at your applicable income tax slab rate.",
  },
  {
    question: "What happens if I break my FD early?",
    answer:
      "Most banks apply a penalty (typically 0.5-1%) on the applicable interest rate for premature withdrawal.",
  },
  {
    question: "Is FD better than RD?",
    answer:
      "FD suits a lump sum you already have; RD suits building up savings through regular monthly deposits.",
  },
];

export default function FDCalculatorPage() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Investment", href: "/calculators/investment" },
            { label: "FD Calculator" },
          ]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          FD Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Calculate your fixed deposit maturity value with quarterly
          compounding, the way most Indian banks compute it.
        </p>

        <div className="mt-10">
          <FDWidget />
        </div>

        <div className="mt-16">
          <ExplanationSection
            title="What is an FD Calculator?"
            paragraphs={[
              "A Fixed Deposit (FD) is a lump-sum investment held with a bank for a fixed tenure at a fixed interest rate. Indian banks typically compound FD interest quarterly, which slightly outperforms simple annual compounding for the same stated rate.",
              "An FD calculator shows the exact maturity value you'd receive, letting you compare it against other low-risk options like RDs or PPF before locking in your money.",
            ]}
            sideTitle="Why Compounding Frequency Matters"
            sideItems={[
              "Quarterly compounding earns marginally more than annual compounding at the same rate.",
              "Interest earned on an FD is fully taxable at your income slab rate.",
              "Premature withdrawal usually comes with a penalty and a lower effective rate.",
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
