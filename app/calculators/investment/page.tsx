import type { Metadata } from "next";
import CategoryLandingPage from "@/components/calculators/CategoryLandingPage";

export const metadata: Metadata = {
  title: "Investment Calculators India",
  description:
    "SIP, Step-up SIP, Lumpsum, PPF, FD, RD, SWP, CAGR, and Compound Interest calculators — model your investments with precision.",
  alternates: {
    canonical: "/calculators/investment",
  },
};

export default function InvestmentCategoryPage() {
  return <CategoryLandingPage category="investment" />;
}
