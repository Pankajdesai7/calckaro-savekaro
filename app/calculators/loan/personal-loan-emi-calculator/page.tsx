import type { Metadata } from "next";
import PersonalLoanEMIWidget from "@/components/calculators/PersonalLoanEMIWidget";
import ExplanationSection from "@/components/calculators/ExplanationSection";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Personal Loan EMI Calculator",
  description: "Calculate your monthly personal loan EMI and total interest cost.",
  alternates: {
    canonical: "/calculators/loan/personal-loan-emi-calculator",
  },
};

const FAQS = [
  {
    question: "Why are personal loan interest rates higher than home loan rates?",
    answer:
      "Personal loans are unsecured — there's no asset backing the loan — so lenders price in more risk with a higher rate.",
  },
  {
    question: "Does prepaying a personal loan save significant interest?",
    answer:
      "Yes, though the shorter tenure means the absolute savings are typically smaller than on a home loan prepayment.",
  },
  {
    question: "What affects the rate I'm offered?",
    answer:
      "Primarily your credit score, income, existing debt, and the lender's own risk policies.",
  },
];

export default function PersonalLoanEMICalculatorPage() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Loan", href: "/calculators/loan" },
            { label: "Personal Loan EMI Calculator" },
          ]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          Personal Loan EMI Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Calculate your monthly personal loan EMI before you borrow.
        </p>

        <div className="mt-10">
          <PersonalLoanEMIWidget />
        </div>

        <div className="mt-16">
          <ExplanationSection
            title="What is a Personal Loan EMI Calculator?"
            paragraphs={[
              "Personal loans are unsecured, which means they typically carry higher interest rates than home or car loans, and shorter tenures — usually one to five years. This calculator shows your exact monthly EMI and total interest cost for any amount, rate, and tenure.",
              "Because personal loan rates vary widely between lenders based on your credit profile, it's worth calculating the EMI at a few different rates before applying, so you know what a “good” offer actually looks like.",
            ]}
            sideTitle="Personal Loan Basics"
            sideItems={[
              "No collateral required, which is why rates run higher than secured loans.",
              "Tenures are usually much shorter than home loans — often 1 to 5 years.",
              "Your credit score is one of the biggest factors in the rate you're offered.",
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
