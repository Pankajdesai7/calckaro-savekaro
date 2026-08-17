import Link from "next/link";
import {
  CATEGORIES,
  getCalculatorsByCategory,
  getCalculatorPath,
  getCategoryPath,
  type CalculatorCategory,
} from "@/lib/calculators/registry";

const LEGAL_LINKS = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms of Service" },
  { href: "/disclaimer", label: "Disclaimer" },
];

const CATEGORY_ORDER: CalculatorCategory[] = [
  "investment",
  "loan",
  "tax",
  "salary",
  "retirement",
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface/70 backdrop-blur-xl border-t border-border px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORY_ORDER.map((category) => {
            const meta = CATEGORIES[category];
            const calculators = getCalculatorsByCategory(category);

            return (
              <div key={category}>
                <Link
                  href={getCategoryPath(category)}
                  className="font-heading text-sm font-bold text-foreground hover:text-primary"
                >
                  {meta.title}
                </Link>
                <ul className="mt-3 space-y-2">
                  {calculators.map((calc) => (
                    <li key={calc.slug}>
                      <Link
                        href={getCalculatorPath(calc)}
                        className="text-sm text-muted-foreground hover:text-foreground"
                      >
                        {calc.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="font-heading font-bold text-lg text-primary">
            CalcKa₹o SaveKa₹o
          </Link>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-sans text-muted-foreground hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <p className="font-mono text-xs text-muted-foreground md:text-right">
            © {year} CalcKa₹o SaveKa₹o. Precision Engineering for Modern Investors.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
