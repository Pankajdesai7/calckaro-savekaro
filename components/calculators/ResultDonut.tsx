const RADIUS = 54;
const STROKE = 10;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

type ResultDonutProps = {
  percentage: number;
  label: string;
  valueLabel: string;
};

const ResultDonut = ({ percentage, label, valueLabel }: ResultDonutProps) => {
  const clamped = Math.min(100, Math.max(0, percentage));
  const offset = CIRCUMFERENCE - (clamped / 100) * CIRCUMFERENCE;

  return (
    <div className="relative flex h-44 w-44 shrink-0 items-center justify-center">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle
          cx="60"
          cy="60"
          r={RADIUS}
          strokeWidth={STROKE}
          className="fill-none stroke-border"
        />
        <circle
          cx="60"
          cy="60"
          r={RADIUS}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          className="fill-none stroke-primary transition-[stroke-dashoffset] duration-500"
        />
      </svg>
      <div className="absolute flex flex-col items-center text-center">
        <span className="text-xs uppercase tracking-wide text-muted-foreground">
          {label}
        </span>
        <span className="font-heading text-2xl font-bold text-primary">
          {valueLabel}
        </span>
      </div>
    </div>
  );
};

export default ResultDonut;
