import type { Metadata } from "next";
import CategoryLandingPage from "@/components/calculators/CategoryLandingPage";

export const metadata: Metadata = {
  title: "Loan Calculators India",
  description:
    "Home loan, personal loan, and car loan EMI calculators, plus a prepayment calculator to see how much interest you can save.",
  alternates: {
    canonical: "/calculators/loan",
  },
};

export default function LoanCategoryPage() {
  return <CategoryLandingPage category="loan" />;
}
