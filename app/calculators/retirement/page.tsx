import type { Metadata } from "next";
import CategoryLandingPage from "@/components/calculators/CategoryLandingPage";

export const metadata: Metadata = {
  title: "Retirement Calculators India",
  description:
    "Retirement corpus and FIRE calculators to plan how much you need to retire comfortably — or retire early.",
  alternates: {
    canonical: "/calculators/retirement",
  },
};

export default function RetirementCategoryPage() {
  return <CategoryLandingPage category="retirement" />;
}
