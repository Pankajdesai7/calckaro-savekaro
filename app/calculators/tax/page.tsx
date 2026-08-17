import type { Metadata } from "next";
import CategoryLandingPage from "@/components/calculators/CategoryLandingPage";

export const metadata: Metadata = {
  title: "Tax Calculators India",
  description:
    "Income tax, HRA exemption, and GST calculators under current Indian tax rules.",
  alternates: {
    canonical: "/calculators/tax",
  },
};

export default function TaxCategoryPage() {
  return <CategoryLandingPage category="tax" />;
}
