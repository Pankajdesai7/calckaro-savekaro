import type { Metadata } from "next";
import { fetchGoldRate } from "@/lib/external/snapdata";
import RateCard from "@/components/rates/RateCard";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Gold Rate Today",
  description:
    "Today's 24K, 22K, and 18K gold rate per gram in India, sourced from IBJA.",
  alternates: {
    canonical: "/gold-rate-today",
  },
};

const LABELS: Record<string, string> = {
  "XAU.24K": "24K Gold",
  "XAU.22K": "22K Gold",
  "XAU.18K": "18K Gold",
};

const FAQS = [
  {
    question: "What's the difference between 24K, 22K, and 18K gold?",
    answer:
      "Karat (K) measures gold purity — 24K is 99.9% pure gold, 22K is about 91.6% pure (mixed with other metals for durability, common in jewellery), and 18K is about 75% pure. Jewellery is typically made from 22K or 18K, not 24K, since pure gold is too soft.",
  },
  {
    question: "Why does the gold rate change every day?",
    answer:
      "Gold is priced based on international spot prices (in USD), converted to INR and adjusted for import duty, demand, and currency fluctuations — all of which shift daily.",
  },
  {
    question: "Why is the jeweller's price different from this rate?",
    answer:
      "This is the benchmark bullion rate. Actual jeweller prices add making charges, wastage, and GST on top, so the final price you pay will be higher than the raw per-gram rate shown here.",
  },
];

export default async function GoldRateTodayPage() {
  const data = await fetchGoldRate();

  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Gold Rate Today" }]}
        />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          Gold Rate Today
        </h1>

        {data ? (
          <>
            <p className="mt-2 text-muted-foreground">
              Rates as of{" "}
              {new Date(data.generated_at).toLocaleString("en-IN", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
              , per gram in INR.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {data.observations.map((obs) => (
                <RateCard
                  key={obs.instrument_id}
                  label={LABELS[obs.instrument] ?? obs.instrument}
                  value={obs.value}
                  unit="gram"
                  secondaryValue={obs.value * 10}
                  secondaryUnit="10 gram"
                  changePct={obs.change_pct}
                />
              ))}
            </div>

            <p className="mt-6 text-xs text-muted-foreground">
              Source: {data.sources[0]?.name} ({data.sources[0]?.url}).
              Rates are benchmark/indicative figures and may differ from
              actual jeweller prices, which include making charges and GST.
            </p>
          </>
        ) : (
          <p className="mt-10 rounded-lg border border-border bg-surface/40 p-6 text-muted-foreground">
            Gold rates are temporarily unavailable. Please check back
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
