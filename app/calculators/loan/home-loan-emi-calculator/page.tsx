import type { Metadata } from "next";
import HomeLoanEMIWidget from "@/components/calculators/HomeLoanEMIWidget";
import ExplanationSection from "@/components/calculators/ExplanationSection";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Home Loan EMI Calculator",
  description:
    "Calculate your monthly home loan EMI, total interest payable, and total repayment amount.",
  alternates: {
    canonical: "/calculators/loan/home-loan-emi-calculator",
  },
};

const FAQS = [
  {
    question: "Does a longer tenure always cost more overall?",
    answer:
      "Yes — a longer tenure lowers your monthly EMI but increases the total interest paid over the life of the loan, since you're paying interest for more months.",
  },
  {
    question: "Can I prepay my home loan to reduce interest?",
    answer:
      "Yes — see our Home Loan Prepayment Calculator to estimate exactly how much a prepayment could save you.",
  },
  {
    question: "What's included in an EMI?",
    answer:
      "Each EMI includes both a principal repayment component and an interest component; the mix shifts toward more principal as the loan matures.",
  },
];

export default function HomeLoanEMICalculatorPage() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Loan", href: "/calculators/loan" },
            { label: "Home Loan EMI Calculator" },
          ]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          Home Loan EMI Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Calculate your monthly home loan EMI and see exactly how much
          you'll pay in interest over the loan tenure.
        </p>

        <div className="mt-10">
          <HomeLoanEMIWidget />
        </div>

        <div className="mt-16">
          <ExplanationSection
            title="What is a Home Loan EMI Calculator?"
            paragraphs={[
              "EMI (Equated Monthly Installment) is the fixed monthly payment you make toward a loan, covering both principal and interest. A home loan EMI calculator shows your exact monthly payment along with the total interest you'll pay over the full tenure.",
              "Because home loans run for long tenures — often 15 to 30 years — even small differences in interest rate or tenure can change your total interest cost by lakhs of rupees. Comparing scenarios before you borrow is worth the five minutes it takes.",
            ]}
            sideTitle="What Affects Your EMI"
            sideItems={[
              "A longer tenure lowers your monthly EMI but increases total interest paid.",
              "Even a 0.5% rate difference can mean lakhs of rupees over a 20-year tenure.",
              "In early years, a larger share of each EMI goes toward interest, not principal.",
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
