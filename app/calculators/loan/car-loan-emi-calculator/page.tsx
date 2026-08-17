import type { Metadata } from "next";
import CarLoanEMIWidget from "@/components/calculators/CarLoanEMIWidget";
import ExplanationSection from "@/components/calculators/ExplanationSection";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Car Loan EMI Calculator",
  description: "Calculate your monthly car loan EMI and total interest payable.",
  alternates: {
    canonical: "/calculators/loan/car-loan-emi-calculator",
  },
};

const FAQS = [
  {
    question: "How much down payment should I make?",
    answer:
      "A larger down payment reduces your loan amount, EMI, and total interest — even 10-20% extra upfront can meaningfully lower your total cost.",
  },
  {
    question: "Is a longer tenure worth it for a lower EMI?",
    answer:
      "It lowers your monthly outflow but increases total interest paid, and cars depreciate — so you could end up owing more than the car is worth for longer.",
  },
  {
    question: "Do used car loans have different rates?",
    answer:
      "Yes, used car loans typically carry higher interest rates than new car loans due to higher perceived risk.",
  },
];

export default function CarLoanEMICalculatorPage() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Loan", href: "/calculators/loan" },
            { label: "Car Loan EMI Calculator" },
          ]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          Car Loan EMI Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Calculate your monthly car loan EMI before you finalize your
          purchase.
        </p>

        <div className="mt-10">
          <CarLoanEMIWidget />
        </div>

        <div className="mt-16">
          <ExplanationSection
            title="What is a Car Loan EMI Calculator?"
            paragraphs={[
              "A car loan is a secured loan — the vehicle itself is the collateral — which typically means lower interest rates than a personal loan, with tenures usually between one and eight years.",
              "This calculator shows your exact monthly EMI and total interest so you can compare loan offers and decide on a down payment that keeps your EMI comfortable.",
            ]}
            sideTitle="Car Loan Basics"
            sideItems={[
              "Secured by the vehicle, so rates are generally lower than personal loans.",
              "A larger down payment reduces both your EMI and total interest paid.",
              "Most lenders cap the loan tenure at 7-8 years for a new car.",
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
