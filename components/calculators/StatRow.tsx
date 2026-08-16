type StatRowProps = {
  label: string;
  value: string;
  dotClassName?: string;
  emphasis?: boolean;
};

const StatRow = ({
  label,
  value,
  dotClassName = "bg-muted-foreground",
  emphasis,
}: StatRowProps) => (
  <div className={emphasis ? "border-t border-border pt-4" : ""}>
    <div className="flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
      <span className={`h-2 w-2 rounded-full ${dotClassName}`} />
      {label}
    </div>
    <p
      className={`mt-1 font-mono font-semibold text-foreground ${
        emphasis ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
      }`}
    >
      {value}
    </p>
  </div>
);

export default StatRow;
