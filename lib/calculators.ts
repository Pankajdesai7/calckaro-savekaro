import { TrendingUp, PenLine, Coins } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Calculator = {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const CALCULATORS: Calculator[] = [
  {
    href: "/sip-calculator",
    title: "SIP Calculator",
    description:
      "Model standard systematic investment plans to project long-term compounding growth.",
    icon: TrendingUp,
  },
  {
    href: "/step-up-sip-calculator",
    title: "Step-up SIP",
    description:
      "Factor in annual increment percentages to your SIPs for aggressive wealth accumulation.",
    icon: PenLine,
  },
  {
    href: "/lumpsum-calculator",
    title: "Lumpsum",
    description:
      "Calculate the future value of a single, one-time investment over a specific duration.",
    icon: Coins,
  },
  {
    href: "/cagr-calculator",
    title: "CAGR",
    description:
      "Determine the Compound Annual Growth Rate to evaluate historic investment performance.",
    icon: TrendingUp,
  },
];
