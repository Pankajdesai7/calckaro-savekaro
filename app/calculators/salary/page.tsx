import type { Metadata } from "next";
import CategoryLandingPage from "@/components/calculators/CategoryLandingPage";

export const metadata: Metadata = {
  title: "Salary Calculators India",
  description:
    "In-hand salary and CTC breakdown calculators to understand where your salary actually goes.",
  alternates: {
    canonical: "/calculators/salary",
  },
};

export default function SalaryCategoryPage() {
  return <CategoryLandingPage category="salary" />;
}
