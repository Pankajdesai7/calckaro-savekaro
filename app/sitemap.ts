import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import {
  CALCULATORS,
  CATEGORIES,
  getCalculatorPath,
  getCategoryPath,
  type CalculatorCategory,
} from "@/lib/calculators/registry";

const STATIC_ROUTES = [
  { path: "/gold-rate-today", priority: 0.9, changeFrequency: "daily" as const },
  { path: "/silver-rate-today", priority: 0.9, changeFrequency: "daily" as const },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/terms-of-service", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/disclaimer", priority: 0.3, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const homepage: MetadataRoute.Sitemap[number] = {
    url: SITE_URL,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 1.0,
  };

  const categoryPages: MetadataRoute.Sitemap = (
    Object.keys(CATEGORIES) as CalculatorCategory[]
  ).map((category) => ({
    url: `${SITE_URL}${getCategoryPath(category)}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const calculatorPages: MetadataRoute.Sitemap = CALCULATORS.map((calc) => ({
    url: `${SITE_URL}${getCalculatorPath(calc)}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const staticPages: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  return [homepage, ...categoryPages, ...calculatorPages, ...staticPages];
}
