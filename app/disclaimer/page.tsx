import type { Metadata } from "next";
import LegalPageLayout from "@/components/legal/LegalPageLayout";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "CalcKa₹o SaveKa₹o's calculators provide estimates only and are not financial advice. Read our full disclaimer before using the results.",
  alternates: {
    canonical: "/disclaimer",
  },
};

export default function DisclaimerPage() {
  return (
    <LegalPageLayout title="Disclaimer" lastUpdated="August 16, 2026">
      <h2>General Disclaimer</h2>
      <p>
        The calculators on CalcKa₹o SaveKa₹o (SIP, Step-up SIP, Lumpsum, and
        CAGR) are provided for informational and illustrative purposes only.
        They are tools to help you explore "what if" scenarios, not
        predictions or guarantees of actual investment performance.
      </p>

      <h2>Not Financial Advice</h2>
      <p>
        Nothing on this Site should be interpreted as investment, financial,
        tax, or legal advice. We are not a registered investment advisor,
        broker, or financial institution. Please consult a certified
        financial advisor before making any investment decision.
      </p>

      <h2>Estimates Only</h2>
      <p>
        All calculations assume a{" "}
        <strong>constant, fixed rate of return</strong> for the entire
        duration you specify. Real investments — particularly market-linked
        instruments like mutual funds — do not grow at a steady, predictable
        rate. Actual returns fluctuate year to year based on market
        conditions.
      </p>

      <h2>Market Risk</h2>
      <p>
        Mutual fund and equity investments are subject to market risk. Past
        performance is not indicative of future results. The "expected
        return rate" you enter into any calculator is an assumption you
        choose, not a rate we predict or endorse.
      </p>

      <h2>No Guarantee of Accuracy</h2>
      <p>
        While we've built these calculators using standard, widely-used
        financial formulas, we make no guarantee that results are free of
        error or perfectly suited to your specific financial situation.
      </p>

      <h2>Consult a Professional</h2>
      <p>
        Before acting on any output from this Site, we strongly recommend
        consulting a SEBI-registered financial advisor who can account for
        your complete financial picture, goals, and risk tolerance.
      </p>
    </LegalPageLayout>
  );
}
