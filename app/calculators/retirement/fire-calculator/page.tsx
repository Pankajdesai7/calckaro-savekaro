import type { Metadata } from "next";
import FIREWidget from "@/components/calculators/FIREWidget";
import ExplanationSection from "@/components/calculators/ExplanationSection";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "FIRE Calculator",
  description:
    "Calculate how many years until you can reach financial independence and retire early, based on your savings rate.",
  alternates: {
    canonical: "/calculators/retirement/fire-calculator",
  },
};

const FAQS = [
  {
    question: "What withdrawal rate should I use?",
    answer:
      "4% is the most commonly cited 'safe withdrawal rate' from historical market research, though some people use a more conservative 3-3.5% for extra safety.",
  },
  {
    question: "Is FIRE realistic on an average income?",
    answer:
      "It depends heavily on your savings rate rather than income level alone — a high savings rate on a modest income can reach FIRE faster than a low savings rate on a high income.",
  },
  {
    question: "What if the calculator says FIRE isn't reachable?",
    answer:
      "That means your current savings rate and assumed return can't reach your FIRE number within 60 years — try increasing monthly savings, extending your timeline, or reducing target expenses.",
  },
];

export default function FIRECalculatorPage() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Retirement", href: "/calculators/retirement" },
            { label: "FIRE Calculator" },
          ]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          FIRE Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          See how many years of saving and investing stand between you and
          financial independence.
        </p>

        <div className="mt-10">
          <FIREWidget />
        </div>

        <div className="mt-16">
          <ExplanationSection
            title="What is a FIRE Calculator?"
            paragraphs={[
              "FIRE (Financial Independence, Retire Early) is a target corpus large enough that a small, sustainable withdrawal rate — commonly 4% a year — covers your annual expenses indefinitely, without depleting the corpus. This calculator computes your personal FIRE number and projects how many years of saving and investing it will take to reach it.",
              "The path to FIRE is driven almost entirely by your savings rate — how much of your income you invest, not just how much you earn — which is why it's popular among people focused on high, consistent monthly investing rather than income alone.",
            ]}
            sideTitle="The Math Behind FIRE"
            sideItems={[
              "FIRE Number = Annual Expenses ÷ Withdrawal Rate — a 4% withdrawal rate implies a corpus of 25× your annual expenses.",
              "A lower withdrawal rate is more conservative but requires a larger corpus.",
              "Consistent monthly investing compounds far more than most people expect over 10-20 years.",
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
