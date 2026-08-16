import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms of Service" },
  { href: "/disclaimer", label: "Disclaimer" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface/70 backdrop-blur-xl border-t border-border px-6 py-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <Link href="/" className="font-heading font-bold text-lg text-primary">
          CalcKa₹o SaveKa₹o
        </Link>

        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {FOOTER_LINKS.map((link) => (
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
    </footer>
  );
};

export default Footer;
