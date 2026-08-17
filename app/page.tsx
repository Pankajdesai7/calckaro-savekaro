import type { Metadata } from "next";
import CalculatorCard from "@/components/CalculatorCard";
import HeroVisual from "@/components/home/HeroVisual";
import FeatureHighlights from "@/components/home/FeatureHighlights";
import FadeInOnScroll from "@/components/home/FadeInOnScroll";
import StaggeredReveal from "@/components/home/StaggeredReveal";
import FAQAccordion from "@/components/calculators/FAQAccordion";
import FAQSchema from "@/components/calculators/FAQSchema";
import JsonLd from "@/components/seo/JsonLd";
import { CALCULATORS, getCalculatorPath } from "@/lib/calculators/registry";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const FEATURED_SLUGS = [
  "sip-calculator",
  "step-up-sip-calculator",
  "lumpsum-calculator",
  "cagr-calculator",
];

const FEATURED_CALCULATORS = CALCULATORS.filter((calc) =>
  FEATURED_SLUGS.includes(calc.slug)
);

export const metadata: Metadata = {
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
};

const HOME_FAQS = [
  {
    question: "Are these financial calculators accurate?",
    answer:
      "Yes — every calculator uses standard, industry-recognized formulas for SIP, lumpsum, step-up SIP, and CAGR calculations. Results are estimates based on the inputs you provide and assume a constant rate of return, so actual investment outcomes will vary.",
  },
  {
    question: "Do I need to create an account to use CalcKa₹o SaveKa₹o?",
    answer:
      "No. Every calculator works instantly in your browser with no sign-up, login, or personal information required.",
  },
  {
    question: "Which calculator should I use — SIP or Lumpsum?",
    answer:
      "Use the SIP calculator if you're investing a fixed amount every month. Use the Lumpsum calculator if you're investing a single amount all at once. If your monthly investment will increase over time, the Step-up SIP calculator models that more accurately.",
  },
  {
    question: "Is my financial data safe?",
    answer:
      "Yes — the numbers you enter are never sent to our servers. All calculations happen locally in your browser. See our Privacy Policy for details.",
  },
];

export default function Home() {
  return (
    <div className="flex-1 px-6 py-20">
      <section className="mx-auto max-w-2xl text-center">
        <span className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Precision Financial Calculators
        </span>

        <h1
          className="animate-fade-in-up mt-6 font-heading text-4xl font-bold text-foreground sm:text-5xl"
          style={{ animationDelay: "100ms" }}
        >
          CalcKa₹o, SaveKa₹o.
        </h1>

        <p
          className="animate-fade-in-up mt-4 text-muted-foreground"
          style={{ animationDelay: "200ms" }}
        >
          From SIPs to home loans, CalcKa₹o SaveKa₹o shows you the real cost
          of every decision — and how small changes today can save you
          lakhs in interest tomorrow.
        </p>

        <div
          className="animate-fade-in-up mt-10 flex justify-center"
          style={{ animationDelay: "300ms" }}
        >
          <HeroVisual />
        </div>
      </section>

      <section id="calculators" className="mx-auto mt-20 max-w-4xl">
        <h2 className="text-center font-heading text-2xl font-bold text-foreground sm:text-3xl">
          Pick a Calculator to Get Started
        </h2>
        <StaggeredReveal className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {FEATURED_CALCULATORS.map((calculator) => (
            <CalculatorCard
              key={calculator.slug}
              href={getCalculatorPath(calculator)}
              title={calculator.title}
              description={calculator.shortDescription}
              icon={calculator.icon}
            />
          ))}
        </StaggeredReveal>
      </section>

      <div className="mx-auto mt-24 max-w-6xl">
        <FeatureHighlights />
      </div>

      <FadeInOnScroll className="mx-auto mt-24 max-w-4xl">
        <div className="rounded-2xl border border-border bg-surface/40 p-8 sm:p-10">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            One Place to Understand How Your Money Grows
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Most people end up checking a SIP calculator on one site, a
              lumpsum calculator on another, and searching separately to
              understand what CAGR even means. CalcKa₹o SaveKa₹o brings all
              four — SIP, Step-up SIP, Lumpsum, and CAGR — into one place,
              so you can move between them without losing your train of
              thought.
            </p>
            <p>
              But the number on the screen is only half the point. Each
              calculator is paired with a plain-language explanation of
              what it actually measures and when you&apos;d reach for it —
              whether that&apos;s seeing how a monthly SIP compounds into
              real wealth over 15 years, working out what a lumpsum could
              grow to, or understanding CAGR well enough to judge if a fund
              is actually performing. The goal is for you to walk away
              understanding how to grow and save your money, not just with
              a number you don&apos;t fully trust.
            </p>
          </div>
        </div>
      </FadeInOnScroll>

      <FadeInOnScroll className="mx-auto mt-24 max-w-4xl">
        <h2 className="font-heading text-3xl font-bold text-foreground">
          Frequently Asked Questions
        </h2>
        <div className="mt-6">
          <FAQAccordion faqs={HOME_FAQS} />
        </div>
      </FadeInOnScroll>

      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      <FAQSchema faqs={HOME_FAQS} />
    </div>
  );
}
