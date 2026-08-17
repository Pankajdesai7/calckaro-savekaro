import { CATEGORIES, getCategoryPath, type CalculatorCategory } from "@/lib/calculators/registry";

const CATEGORY_ORDER: CalculatorCategory[] = [
  "investment",
  "loan",
  "tax",
  "salary",
  "retirement",
];

export const NAV_LINKS = CATEGORY_ORDER.map((category) => ({
  href: getCategoryPath(category),
  label: CATEGORIES[category].title,
}));
