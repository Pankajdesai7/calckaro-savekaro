"use client";

import { useMemo, useState } from "react";
import InputSlider from "./InputSlider";
import StatCard from "./StatCard";
import StatRow from "./StatRow";
import { calculateRetirementCorpus } from "@/lib/calculations/retirementCorpus";
import { formatCurrency } from "@/lib/format";

const RetirementCorpusWidget = () => {
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(60);
  const [lifeExpectancy, setLifeExpectancy] = useState(85);
  const [monthlyExpense, setMonthlyExpense] = useState(50000);
  const [inflation, setInflation] = useState(6);
  const [postReturnRate, setPostReturnRate] = useState(8);

  const result = useMemo(
    () =>
      calculateRetirementCorpus(
        currentAge,
        retirementAge,
        lifeExpectancy,
        monthlyExpense,
        inflation,
        postReturnRate
      ),
    [currentAge, retirementAge, lifeExpectancy, monthlyExpense, inflation, postReturnRate]
  );

  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      <div className="space-y-8 rounded-2xl border border-border bg-surface/40 p-6 sm:p-8 md:p-10">
        <InputSlider
          label="Current Age"
          value={currentAge}
          onChange={setCurrentAge}
          min={18}
          max={65}
          step={1}
          suffix="Yr"
        />
        <InputSlider
          label="Retirement Age"
          value={retirementAge}
          onChange={setRetirementAge}
          min={40}
          max={75}
          step={1}
          suffix="Yr"
        />
        <InputSlider
          label="Life Expectancy"
          value={lifeExpectancy}
          onChange={setLifeExpectancy}
          min={60}
          max={100}
          step={1}
          suffix="Yr"
        />
        <InputSlider
          label="Current Monthly Expense"
          value={monthlyExpense}
          onChange={setMonthlyExpense}
          min={5000}
          max={500000}
          step={1000}
          prefix="₹"
        />
        <InputSlider
          label="Expected Inflation"
          value={inflation}
          onChange={setInflation}
          min={1}
          max={12}
          step={0.5}
          suffix="%"
        />
        <InputSlider
          label="Post-Retirement Return Rate"
          value={postReturnRate}
          onChange={setPostReturnRate}
          min={1}
          max={15}
          step={0.5}
          suffix="%"
        />
      </div>

      <StatCard className="space-y-4">
        <StatRow
          label="Required Retirement Corpus"
          value={formatCurrency(result.requiredCorpus)}
          dotClassName="bg-primary"
          emphasis
        />
        <StatRow
          label="Future Monthly Expense at Retirement"
          value={formatCurrency(result.futureMonthlyExpense)}
          dotClassName="bg-muted-foreground"
        />
        <StatRow
          label="Years to Retirement"
          value={`${result.yearsToRetirement} Yr`}
          dotClassName="bg-muted-foreground"
        />
        <StatRow
          label="Years Corpus Must Last"
          value={`${result.yearsInRetirement} Yr`}
          dotClassName="bg-muted-foreground"
        />
      </StatCard>
    </div>
  );
};

export default RetirementCorpusWidget;
