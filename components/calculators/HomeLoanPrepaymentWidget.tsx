"use client";

import { useMemo, useState } from "react";
import InputSlider from "./InputSlider";
import StatCard from "./StatCard";
import StatRow from "./StatRow";
import { calculateLoanPrepayment } from "@/lib/calculations/loanPrepayment";
import { formatCurrency } from "@/lib/format";

const formatMonthsAsYears = (months: number) => {
  const years = Math.floor(months / 12);
  const remMonths = Math.round(months % 12);
  return `${years}y ${remMonths}m`;
};

const HomeLoanPrepaymentWidget = () => {
  const [outstanding, setOutstanding] = useState(3000000);
  const [annualRate, setAnnualRate] = useState(8.5);
  const [remainingYears, setRemainingYears] = useState(15);
  const [prepayment, setPrepayment] = useState(500000);

  const result = useMemo(
    () =>
      calculateLoanPrepayment(outstanding, annualRate, remainingYears, prepayment),
    [outstanding, annualRate, remainingYears, prepayment]
  );

  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      <div className="space-y-8 rounded-2xl border border-border bg-surface/40 p-6 sm:p-8 md:p-10">
        <InputSlider
          label="Outstanding Loan Amount"
          value={outstanding}
          onChange={setOutstanding}
          min={100000}
          max={20000000}
          step={50000}
          prefix="₹"
        />
        <InputSlider
          label="Interest Rate"
          value={annualRate}
          onChange={setAnnualRate}
          min={5}
          max={15}
          step={0.05}
          suffix="%"
        />
        <InputSlider
          label="Remaining Tenure"
          value={remainingYears}
          onChange={setRemainingYears}
          min={1}
          max={30}
          step={1}
          suffix="Yr"
        />
        <InputSlider
          label="Prepayment Amount"
          value={prepayment}
          onChange={setPrepayment}
          min={0}
          max={outstanding}
          step={50000}
          prefix="₹"
        />
      </div>

      <StatCard className="space-y-4">
        <StatRow
          label="Interest Saved"
          value={formatCurrency(result.interestSaved)}
          dotClassName="bg-primary"
          emphasis
        />
        <StatRow
          label="Tenure Reduced By"
          value={formatMonthsAsYears(result.tenureReducedMonths)}
          dotClassName="bg-primary"
        />
        <StatRow
          label="New Tenure"
          value={formatMonthsAsYears(result.newTenureMonths)}
          dotClassName="bg-muted-foreground"
        />
        <StatRow
          label="EMI (unchanged)"
          value={formatCurrency(result.emi)}
          dotClassName="bg-muted-foreground"
        />
      </StatCard>
    </div>
  );
};

export default HomeLoanPrepaymentWidget;
