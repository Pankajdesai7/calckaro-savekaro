import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type CalculatorCardProps = {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

const CalculatorCard = ({ href, title, description, icon: Icon }: CalculatorCardProps) => {
  return (
    <Link
      href={href}
      className="group block h-full rounded-2xl border border-border p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
    >
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 transition-transform duration-200 group-hover:scale-110">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <h3 className="mb-2 font-heading text-lg font-bold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </Link>
  );
};

export default CalculatorCard;
