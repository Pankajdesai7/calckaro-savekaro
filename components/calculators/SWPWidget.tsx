"use client";

import { useMemo, useState } from "react";
import InputSlider from "./InputSlider";
import StatCard from "./StatCard";
import StatRow from "./StatRow";
import { calculateSWP } from "@/lib/calculations/swp";
import { formatCurrency } from "@/lib/format";

const SWPWidget = () => {
  const [totalInvestment, setTotalInvestment] = useState(1000000);
  const [monthlyWithdrawal, setMonthlyWithdrawal] = useState(8000);
  const [annualRate, setAnnualRate] = useState(10);
  const [years, setYears] = useState(15);

  const result = useMemo(
    () => calculateSWP(totalInvestment, monthlyWithdrawal, annualRate, years),
    [totalInvestment, monthlyWithdrawal, annualRate, years]
  );

  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      <div className="space-y-8 rounded-2xl border border-border bg-surface/40 p-6 sm:p-8 md:p-10">
        <InputSlider
          label="Total Investment"
          value={totalInvestment}
          onChange={setTotalInvestment}
          min={100000}
          max={10000000}
          step={50000}
          prefix="₹"
        />
        <InputSlider
          label="Monthly Withdrawal"
          value={monthlyWithdrawal}
          onChange={setMonthlyWithdrawal}
          min={1000}
          max={200000}
          step={500}
          prefix="₹"
        />
        <InputSlider
          label="Expected Return Rate"
          value={annualRate}
          onChange={setAnnualRate}
          min={1}
          max={30}
          step={0.5}
          suffix="%"
        />
        <InputSlider
          label="Time Period"
          value={years}
          onChange={setYears}
          min={1}
          max={40}
          step={1}
          suffix="Yr"
        />
      </div>

      <StatCard className="space-y-4">
        {result.monthsUntilDepleted !== null && (
          <p className="rounded-lg border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
            At this withdrawal rate, your corpus runs out after{" "}
            {Math.round(result.monthsUntilDepleted / 12)} years —before your{" "}
            {years}-year target.
          </p>
        )}
        <StatRow
          label="Total Withdrawn"
          value={formatCurrency(result.totalWithdrawn)}
          dotClassName="bg-primary"
        />
        <StatRow
          label={
            result.monthsUntilDepleted !== null
              ? "Balance at Depletion"
              : "Balance Remaining"
          }
          value={formatCurrency(result.finalBalance)}
          emphasis
        />
      </StatCard>
    </div>
  );
};

export default SWPWidget;
