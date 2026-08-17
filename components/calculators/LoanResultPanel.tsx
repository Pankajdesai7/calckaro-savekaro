import StatCard from "./StatCard";
import StatRow from "./StatRow";
import { formatCurrency } from "@/lib/format";

type LoanResultPanelProps = {
  emi: number;
  totalInterest: number;
  totalPayment: number;
  principal: number;
};

const LoanResultPanel = ({
  emi,
  totalInterest,
  totalPayment,
  principal,
}: LoanResultPanelProps) => (
  <StatCard className="flex flex-col items-center gap-6 text-center">
    <span className="text-sm uppercase tracking-wide text-muted-foreground">
      Monthly EMI
    </span>
    <span className="font-heading text-5xl font-bold text-primary sm:text-6xl">
      {formatCurrency(emi)}
    </span>
    <div className="grid w-full grid-cols-2 gap-6 text-left">
      <StatRow
        label="Principal Amount"
        value={formatCurrency(principal)}
        dotClassName="bg-muted-foreground"
      />
      <StatRow
        label="Total Interest"
        value={formatCurrency(totalInterest)}
        dotClassName="bg-primary"
      />
    </div>
    <div className="w-full border-t border-border pt-4 text-left">
      <StatRow label="Total Payment" value={formatCurrency(totalPayment)} emphasis />
    </div>
  </StatCard>
);

export default LoanResultPanel;
