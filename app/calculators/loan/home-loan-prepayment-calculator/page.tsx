import type { Metadata } from "next";
import HomeLoanPrepaymentWidget from "@/components/calculators/HomeLoanPrepaymentWidget";
import ExplanationSection from "@/components/calculators/ExplanationSection";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Home Loan Prepayment Calculator",
  description:
    "See how much interest a lump-sum prepayment can save on your home loan, and how much it shortens your remaining tenure.",
  alternates: {
    canonical: "/calculators/loan/home-loan-prepayment-calculator",
  },
};

const FAQS = [
  {
    question: "Is there a penalty for prepaying a home loan?",
    answer:
      "For floating-rate home loans, RBI rules mean banks generally cannot charge a prepayment penalty to individual borrowers. Fixed-rate loans may still carry a charge — check your loan agreement.",
  },
  {
    question: "Should I prepay or invest the extra money instead?",
    answer:
      "Compare your loan's interest rate against the return you'd realistically expect from investing — if your investment return is meaningfully higher, investing may be the better move, and vice versa.",
  },
  {
    question: "Does prepayment always reduce my tenure?",
    answer:
      "Only if you keep your EMI unchanged after prepaying. If you ask your lender to reduce the EMI instead, your tenure stays the same.",
  },
];

export default function HomeLoanPrepaymentCalculatorPage() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Loan", href: "/calculators/loan" },
            { label: "Home Loan Prepayment Calculator" },
          ]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          Home Loan Prepayment Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          See exactly how much interest a lump-sum prepayment saves,
          assuming your EMI stays the same.
        </p>

        <div className="mt-10">
          <HomeLoanPrepaymentWidget />
        </div>

        <div className="mt-16">
          <ExplanationSection
            title="What is a Home Loan Prepayment Calculator?"
            paragraphs={[
              "Prepaying part of your home loan reduces your outstanding principal. If you keep your EMI the same after prepaying, the loan simply finishes earlier — and you save all the interest you would have paid during those remaining months.",
              "This calculator compares your original loan payoff against a version where you make a one-time lump-sum prepayment today, showing the interest saved and how much sooner you'd be loan-free.",
            ]}
            sideTitle="Two Ways to Use a Prepayment"
            sideItems={[
              "Keep the EMI the same and finish earlier (what this calculator models) — usually the better choice for interest savings.",
              "Or reduce your EMI and keep the same tenure — lowers monthly outflow instead of total interest.",
              "Most lenders allow prepayment on floating-rate home loans without a penalty.",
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
