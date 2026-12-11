import { formatCurrency } from "@/lib/format";

type RateCardProps = {
  label: string;
  value: number;
  unit: string;
  changePct: number;
  secondaryValue?: number;
  secondaryUnit?: string;
};

const RateCard = ({
  label,
  value,
  unit,
  changePct,
  secondaryValue,
  secondaryUnit,
}: RateCardProps) => {
  const isUp = changePct >= 0;

  return (
    <div className="rounded-2xl border border-border bg-surface/40 p-6 sm:p-8">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-2 font-heading text-3xl font-bold text-foreground sm:text-4xl">
        {formatCurrency(value)}
        <span className="ml-1 text-base font-normal text-muted-foreground">
          /{unit}
        </span>
      </p>
      {secondaryValue !== undefined && (
        <p className="mt-1 font-mono text-sm text-muted-foreground">
          {formatCurrency(secondaryValue)} /{secondaryUnit}
        </p>
      )}
      <p
        className={`mt-3 text-sm font-mono ${
          isUp ? "text-success" : "text-danger"
        }`}
      >
        {isUp ? "▲" : "▼"} {Math.abs(changePct).toFixed(2)}% vs previous close
      </p>
    </div>
  );
};

export default RateCard;
