import type { Metadata } from "next";
import SIPWidget from "@/components/calculators/SIPWidget";
import ExplanationSection from "@/components/calculators/ExplanationSection";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "SIP Calculator",
  description:
    "Calculate the future value of your monthly SIP investments. Model compounding growth, invested amount, and estimated returns instantly.",
  alternates: {
    canonical: "/calculators/investment/sip-calculator",
  },
};

const FAQS = [
  {
    question: "Is SIP better than Lumpsum?",
    answer:
      "SIP is generally better for volatile markets as it averages out costs. Lumpsum can be more effective if you have a large surplus and the market is at a low point.",
  },
  {
    question: "Can I change my SIP amount?",
    answer:
      "Yes, most mutual funds allow you to 'Step-up' or modify your SIP amount. You can also pause or stop your SIP at any time without penalties in most cases.",
  },
  {
    question: "What is the ideal tenure for SIP?",
    answer:
      "For equity mutual funds, a tenure of 5-10 years or more is ideal to ride out market cycles and truly benefit from the power of compounding.",
  },
];

export default function SIPCalculatorPage() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Investment", href: "/calculators/investment" },
            { label: "SIP Calculator" },
          ]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          SIP Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Model your long-term compounding growth. Precision-calculate your
          future wealth by adjusting your monthly systematic investment plan
          parameters.
        </p>

        <div className="mt-10">
          <SIPWidget />
        </div>

        <div className="mt-16">
          <ExplanationSection
            title="What is an SIP Calculator?"
            paragraphs={[
              "A Systematic Investment Plan (SIP) calculator is a smart tool that helps you estimate the returns on your mutual fund investments made through SIP. It simplifies complex financial projections into clear, actionable data.",
              <>
                By investing a fixed amount regularly, you benefit from{" "}
                <strong className="text-foreground">
                  Rupee Cost Averaging
                </strong>
                , which means you buy more units when prices are low and
                fewer when prices are high, reducing your average cost over
                time.
              </>,
            ]}
            sideTitle="The Power of Compounding"
            sideItems={[
              "Small regular contributions grow into significant wealth over long periods.",
              "Earnings on your earnings create an exponential growth curve.",
              "The earlier you start, the more time your money has to multiply.",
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
