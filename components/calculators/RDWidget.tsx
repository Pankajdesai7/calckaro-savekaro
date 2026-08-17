"use client";

import { useMemo, useState } from "react";
import InputSlider from "./InputSlider";
import ResultPanel from "./ResultPanel";
import { calculateRD } from "@/lib/calculations/rd";

const RDWidget = () => {
  const [monthlyDeposit, setMonthlyDeposit] = useState(5000);
  const [annualRate, setAnnualRate] = useState(6.5);
  const [years, setYears] = useState(5);

  const result = useMemo(
    () => calculateRD(monthlyDeposit, annualRate, years),
    [monthlyDeposit, annualRate, years]
  );

  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      <div className="space-y-8 rounded-2xl border border-border bg-surface/40 p-6 sm:p-8 md:p-10">
        <InputSlider
          label="Monthly Deposit"
          value={monthlyDeposit}
          onChange={setMonthlyDeposit}
          min={500}
          max={200000}
          step={500}
          prefix="₹"
        />
        <InputSlider
          label="Interest Rate"
          value={annualRate}
          onChange={setAnnualRate}
          min={1}
          max={12}
          step={0.1}
          suffix="%"
        />
        <InputSlider
          label="Time Period"
          value={years}
          onChange={setYears}
          min={1}
          max={10}
          step={1}
          suffix="Yr"
        />
      </div>

      <ResultPanel {...result} investedLabel="Total Deposited" />
    </div>
  );
};

export default RDWidget;
