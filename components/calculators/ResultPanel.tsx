import ResultDonut from "./ResultDonut";
import StatRow from "./StatRow";
import { formatCurrency, formatPercent } from "@/lib/format";

type ResultPanelProps = {
  investedAmount: number;
  estimatedReturns: number;
  totalValue: number;
  wealthGainPercent: number;
  investedLabel?: string;
};

const ResultPanel = ({
  investedAmount,
  estimatedReturns,
  totalValue,
  wealthGainPercent,
  investedLabel = "Invested Amount",
}: ResultPanelProps) => {
  return (
    <div className="flex flex-col items-center gap-8 rounded-2xl border border-border bg-surface/40 p-6 sm:p-8 md:p-10 lg:flex-row">
      <ResultDonut
        percentage={wealthGainPercent}
        label="Wealth Gain"
        valueLabel={formatPercent(wealthGainPercent, 0)}
      />
      <div className="w-full flex-1 space-y-4">
        <StatRow
          label={investedLabel}
          value={formatCurrency(investedAmount)}
          dotClassName="bg-muted-foreground"
        />
        <StatRow
          label="Est. Returns"
          value={formatCurrency(estimatedReturns)}
          dotClassName="bg-primary"
        />
        <StatRow
          label="Total Value"
          value={formatCurrency(totalValue)}
          emphasis
        />
      </div>
    </div>
  );
};

export default ResultPanel;
