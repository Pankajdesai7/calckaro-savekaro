import type { Metadata } from "next";
import { fetchSilverRate } from "@/lib/external/snapdata";
import RateCard from "@/components/rates/RateCard";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Silver Rate Today",
  description: "Today's silver rate per kilogram in India, sourced from IBJA.",
  alternates: {
    canonical: "/silver-rate-today",
  },
};

const FAQS = [
  {
    question: "Is silver priced per gram or per kilogram in India?",
    answer:
      "Silver is conventionally quoted per kilogram in the Indian bullion market, unlike gold which is quoted per gram or per 10 grams.",
  },
  {
    question: "Why is silver more volatile than gold?",
    answer:
      "Silver has a smaller, less liquid market than gold and significant industrial demand (electronics, solar panels), making its price more sensitive to swings in both investment and industrial demand.",
  },
  {
    question: "Is this the price I'd pay at a jewellery store?",
    answer:
      "No — this is the benchmark bullion rate. Retail prices include making charges and GST on top of this base rate.",
  },
];

export default async function SilverRateTodayPage() {
  const data = await fetchSilverRate();
  const observation = data?.observations[0];

  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Silver Rate Today" }]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          Silver Rate Today
        </h1>

        {data && observation ? (
          <>
            <p className="mt-2 text-muted-foreground">
              Rates as of{" "}
              {new Date(data.generated_at).toLocaleString("en-IN", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
              , per kilogram in INR.
            </p>

            <div className="mt-10 max-w-sm">
              <RateCard
                label="Silver"
                value={observation.value}
                unit="kg"
                changePct={observation.change_pct}
              />
            </div>

            <p className="mt-6 text-xs text-muted-foreground">
              Source: {data.sources[0]?.name} ({data.sources[0]?.url}).
              Rates are benchmark/indicative figures and may differ from
              actual jeweller prices, which include making charges and GST.
            </p>
          </>
        ) : (
          <p className="mt-10 rounded-lg border border-border bg-surface/40 p-6 text-muted-foreground">
            Silver rates are temporarily unavailable. Please check back
            shortly.
          </p>
        )}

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
