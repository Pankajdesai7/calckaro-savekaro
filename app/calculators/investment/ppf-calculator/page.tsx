import type { Metadata } from "next";
import PPFWidget from "@/components/calculators/PPFWidget";
import ExplanationSection from "@/components/calculators/ExplanationSection";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "PPF Calculator",
  description:
    "Calculate your Public Provident Fund maturity value based on yearly contributions, current interest rate, and the 15-year lock-in period.",
  alternates: {
    canonical: "/calculators/investment/ppf-calculator",
  },
};

const FAQS = [
  {
    question: "What is the current PPF interest rate?",
    answer:
      "The government revises the PPF rate quarterly. This calculator defaults to a representative rate — check the current official rate before relying on the exact number.",
  },
  {
    question: "Can I withdraw from PPF before 15 years?",
    answer:
      "Partial withdrawals are allowed from the 7th year onward, subject to conditions.",
  },
  {
    question: "Is PPF interest taxable?",
    answer:
      "No — PPF has EEE (Exempt-Exempt-Exempt) status, meaning contributions, interest, and maturity proceeds are all tax-free.",
  },
];

export default function PPFCalculatorPage() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Investment", href: "/calculators/investment" },
            { label: "PPF Calculator" },
          ]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          PPF Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Project the maturity value of your Public Provident Fund based on
          yearly contributions.
        </p>

        <div className="mt-10">
          <PPFWidget />
        </div>

        <div className="mt-16">
          <ExplanationSection
            title="What is a PPF Calculator?"
            paragraphs={[
              "The Public Provident Fund (PPF) is a government-backed, long-term savings scheme with a mandatory 15-year lock-in and interest set quarterly by the government. A PPF calculator projects your maturity value based on your yearly contribution and the current interest rate.",
              "PPF contributions, interest earned, and the maturity amount are all tax-exempt under the current tax rules (EEE status), making it a common choice for long-term, low-risk savings.",
            ]}
            sideTitle="Key PPF Rules"
            sideItems={[
              "Maximum contribution is ₹1,50,000 per financial year.",
              "Minimum lock-in period is 15 years, extendable in blocks of 5 years.",
              "Interest is set by the government each quarter and compounds annually.",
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
