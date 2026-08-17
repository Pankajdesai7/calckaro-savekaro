"use client";

import { useMemo, useState } from "react";
import InputSlider from "./InputSlider";
import StatCard from "./StatCard";
import StatRow from "./StatRow";
import { calculateFIRE } from "@/lib/calculations/fire";
import { formatCurrency } from "@/lib/format";

const FIREWidget = () => {
  const [currentAge, setCurrentAge] = useState(28);
  const [annualExpenses, setAnnualExpenses] = useState(600000);
  const [withdrawalRate, setWithdrawalRate] = useState(4);
  const [currentInvestments, setCurrentInvestments] = useState(1000000);
  const [monthlySavings, setMonthlySavings] = useState(40000);
  const [annualReturn, setAnnualReturn] = useState(10);

  const result = useMemo(
    () =>
      calculateFIRE(
        currentAge,
        annualExpenses,
        withdrawalRate,
        currentInvestments,
        monthlySavings,
        annualReturn
      ),
    [currentAge, annualExpenses, withdrawalRate, currentInvestments, monthlySavings, annualReturn]
  );

  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      <div className="space-y-8 rounded-2xl border border-border bg-surface/40 p-6 sm:p-8 md:p-10">
        <InputSlider
          label="Current Age"
          value={currentAge}
          onChange={setCurrentAge}
          min={18}
          max={60}
          step={1}
          suffix="Yr"
        />
        <InputSlider
          label="Current Annual Expenses"
          value={annualExpenses}
          onChange={setAnnualExpenses}
          min={100000}
          max={5000000}
          step={10000}
          prefix="₹"
        />
        <InputSlider
          label="Safe Withdrawal Rate"
          value={withdrawalRate}
          onChange={setWithdrawalRate}
          min={2}
          max={8}
          step={0.5}
          suffix="%"
        />
        <InputSlider
          label="Current Investments"
          value={currentInvestments}
          onChange={setCurrentInvestments}
          min={0}
          max={20000000}
          step={50000}
          prefix="₹"
        />
        <InputSlider
          label="Monthly Savings"
          value={monthlySavings}
          onChange={setMonthlySavings}
          min={1000}
          max={500000}
          step={1000}
          prefix="₹"
        />
        <InputSlider
          label="Expected Return Rate"
          value={annualReturn}
          onChange={setAnnualReturn}
          min={1}
          max={20}
          step={0.5}
          suffix="%"
        />
      </div>

      <StatCard className="space-y-4">
        <StatRow
          label="FIRE Number"
          value={formatCurrency(result.fireNumber)}
          dotClassName="bg-primary"
          emphasis
        />
        {result.yearsToFire !== null && result.fireAge !== null ? (
          <>
            <StatRow
              label="Years to FIRE"
              value={`${result.yearsToFire.toFixed(1)} Yr`}
              dotClassName="bg-muted-foreground"
            />
            <StatRow
              label="Projected FIRE Age"
              value={`${result.fireAge.toFixed(0)}`}
              dotClassName="bg-muted-foreground"
            />
          </>
        ) : (
          <p className="rounded-lg border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
            At this savings rate and return, FIRE isn&apos;t reachable within
            60 years — try increasing monthly savings or the return rate.
          </p>
        )}
      </StatCard>
    </div>
  );
};

export default FIREWidget;
