import type { Metadata } from "next";
import GSTWidget from "@/components/calculators/GSTWidget";
import ExplanationSection from "@/components/calculators/ExplanationSection";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "GST Calculator",
  description: "Add or remove GST from any amount at standard Indian GST rates.",
  alternates: {
    canonical: "/calculators/tax/gst-calculator",
  },
};

const FAQS = [
  {
    question: "What's the difference between adding and removing GST?",
    answer:
      "'Add GST' takes a base price and adds tax on top. 'Remove GST' takes a price that already includes GST and works backward to find the original base amount.",
  },
  {
    question: "Why isn't GST removal just amount × rate?",
    answer:
      "Because the entered amount already includes GST, you have to divide by (1 + rate) first to find the true base — multiplying by the rate directly would overstate the GST portion.",
  },
  {
    question: "Do all products have the same GST rate?",
    answer:
      "No — rates vary by category, from 0% (exempt) up to 28%, set by the GST Council.",
  },
];

export default function GSTCalculatorPage() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Tax", href: "/calculators/tax" },
            { label: "GST Calculator" },
          ]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          GST Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Add GST to a base amount, or work out the base amount from a
          GST-inclusive price.
        </p>

        <div className="mt-10">
          <GSTWidget />
        </div>

        <div className="mt-16">
          <ExplanationSection
            title="What is a GST Calculator?"
            paragraphs={[
              "Goods and Services Tax (GST) is applied at different rates — commonly 5%, 12%, 18%, or 28% — depending on the category of goods or services. This calculator works both ways: add GST to a base price, or back-calculate the base price from a GST-inclusive amount.",
              "This is useful for freelancers and small businesses quoting prices, or for anyone checking whether a listed 'inclusive of GST' price breaks down the way they expect.",
            ]}
            sideTitle="Common GST Rates"
            sideItems={[
              "5% — essential goods and some services.",
              "12% and 18% — most standard goods and services (18% is the most common rate).",
              "28% — luxury and sin goods.",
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
