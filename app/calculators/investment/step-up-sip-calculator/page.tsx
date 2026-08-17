import type { Metadata } from "next";
import StepUpSIPWidget from "@/components/calculators/StepUpSIPWidget";
import ExplanationSection from "@/components/calculators/ExplanationSection";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Step-up SIP Calculator",
  description:
    "Calculate returns on a Step-up SIP where your monthly investment increases every year. See how rising contributions accelerate wealth creation.",
  alternates: {
    canonical: "/calculators/investment/step-up-sip-calculator",
  },
};

const FAQS = [
  {
    question: "What is a good step-up percentage?",
    answer:
      "10-15% is common, roughly matching typical annual salary increments, so your investment grows in line with your income.",
  },
  {
    question: "How is Step-up SIP different from a regular SIP?",
    answer:
      "In a regular SIP the monthly amount stays fixed for the entire tenure. In a Step-up SIP, the monthly amount increases by a set percentage every year, so you invest more as your income grows.",
  },
  {
    question: "Does Step-up SIP work with all mutual funds?",
    answer:
      "Most fund houses support a step-up or 'top-up' SIP option that you can set up when starting or modifying your SIP mandate.",
  },
];

export default function StepUpSIPCalculatorPage() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Investment", href: "/calculators/investment" },
            { label: "Step-up SIP Calculator" },
          ]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          Step-up SIP Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Factor in annual increment percentages to your SIPs for aggressive
          wealth accumulation as your income grows.
        </p>

        <div className="mt-10">
          <StepUpSIPWidget />
        </div>

        <div className="mt-16">
          <ExplanationSection
            title="What is a Step-up SIP Calculator?"
            paragraphs={[
              "A Step-up SIP calculator estimates returns on a SIP where the monthly investment amount increases by a fixed percentage every year, instead of staying constant for the entire tenure.",
              "This mirrors how income typically grows over a career — as your salary rises, so does the amount you invest, which meaningfully increases your final corpus compared to a flat SIP of the same starting amount.",
            ]}
            sideTitle="Why Step-up Helps"
            sideItems={[
              "Investment keeps pace with rising income instead of losing value to inflation.",
              "Larger contributions in later years compound for less time but add up in absolute terms.",
              "Small annual increases compound into a significantly larger final corpus.",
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
