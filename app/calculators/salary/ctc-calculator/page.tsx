import type { Metadata } from "next";
import CTCWidget from "@/components/calculators/CTCWidget";
import ExplanationSection from "@/components/calculators/ExplanationSection";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "CTC Calculator",
  description:
    "Break down your annual CTC into its individual components — basic, HRA, PF, and gratuity.",
  alternates: {
    canonical: "/calculators/salary/ctc-calculator",
  },
};

const FAQS = [
  {
    question: "Is this breakdown the same at every company?",
    answer:
      "No — this uses standard industry assumptions. Actual CTC structures vary; check your specific offer letter or payslip for exact percentages.",
  },
  {
    question: "Does a higher basic salary always mean more take-home pay?",
    answer:
      "Not necessarily — a higher basic increases PF and gratuity contributions too, which reduces immediate take-home even though it builds long-term retirement savings.",
  },
  {
    question: "What's the difference between CTC and gross salary?",
    answer:
      "Gross salary is roughly your CTC minus the employer's PF contribution and other non-cash components — it's closer to what shows on your payslip before deductions.",
  },
];

export default function CTCCalculatorPage() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Salary", href: "/calculators/salary" },
            { label: "CTC Calculator" },
          ]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          CTC Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          See how your CTC breaks down into basic salary, HRA, PF, and
          gratuity.
        </p>

        <div className="mt-10">
          <CTCWidget />
        </div>

        <div className="mt-16">
          <ExplanationSection
            title="What is a CTC Calculator?"
            paragraphs={[
              "CTC (Cost to Company) is the total amount a company spends on you annually — it's a bundle of several components, not a single cash figure. This calculator breaks a given CTC down into its typical components: basic salary, HRA, employer PF contribution, gratuity, and other allowances.",
              "Understanding this breakdown helps you see why your in-hand salary is lower than your CTC, and gives you a clearer basis for negotiating an offer.",
            ]}
            sideTitle="Typical CTC Components"
            sideItems={[
              "Basic Salary — usually the largest fixed component, and the base for other calculations like PF and gratuity.",
              "HRA — House Rent Allowance, partly tax-exempt if you pay rent (Old Regime only).",
              "Employer PF & Gratuity — retirement benefits that build up over your tenure but aren't paid monthly.",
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
