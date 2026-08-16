import { LayoutGrid, BookOpen, TrendingUp, IndianRupee } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import StaggeredReveal from "./StaggeredReveal";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const FEATURES: Feature[] = [
  {
    icon: LayoutGrid,
    title: "Every Calculator, One Place",
    description:
      "SIP, Step-up SIP, Lumpsum, and CAGR — all the tools you need to plan your money, without switching between different sites.",
  },
  {
    icon: BookOpen,
    title: "Understand, Not Just Calculate",
    description:
      "Each calculator explains what it measures and when to use it, so you learn the concept behind the number.",
  },
  {
    icon: TrendingUp,
    title: "Watch Your Money Grow",
    description:
      "See exactly how compounding turns small, regular investments into real wealth over time.",
  },
  {
    icon: IndianRupee,
    title: "Built for India",
    description:
      "Amounts in ₹ with lakh and crore formatting, tailored to how SIP and lumpsum investing actually works here.",
  },
];

const FeatureHighlights = () => {
  return (
    <StaggeredReveal className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {FEATURES.map((feature) => (
        <div
          key={feature.title}
          className="h-full rounded-2xl border border-border bg-surface/40 p-6"
        >
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <feature.icon className="h-5 w-5 text-primary" />
          </div>
          <h3 className="mb-2 font-heading text-base font-bold text-foreground">
            {feature.title}
          </h3>
          <p className="text-sm text-muted-foreground">
            {feature.description}
          </p>
        </div>
      ))}
    </StaggeredReveal>
  );
};

export default FeatureHighlights;
