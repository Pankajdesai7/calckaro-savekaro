"use client";

import { useMemo, useState } from "react";
import InputSlider from "./InputSlider";
import ResultPanel from "./ResultPanel";
import { calculateCompoundInterest } from "@/lib/calculations/compoundInterest";

const CompoundInterestWidget = () => {
  const [principal, setPrincipal] = useState(100000);
  const [annualRate, setAnnualRate] = useState(10);
  const [years, setYears] = useState(10);
  const [compoundsPerYear, setCompoundsPerYear] = useState(4);

  const result = useMemo(
    () => calculateCompoundInterest(principal, annualRate, years, compoundsPerYear),
    [principal, annualRate, years, compoundsPerYear]
  );

  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      <div className="space-y-8 rounded-2xl border border-border bg-surface/40 p-6 sm:p-8 md:p-10">
        <InputSlider
          label="Principal Amount"
          value={principal}
          onChange={setPrincipal}
          min={1000}
          max={5000000}
          step={1000}
          prefix="₹"
        />
        <InputSlider
          label="Interest Rate"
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
        <InputSlider
          label="Compounds Per Year"
          value={compoundsPerYear}
          onChange={setCompoundsPerYear}
          min={1}
          max={12}
          step={1}
          suffix="x"
        />
      </div>

      <ResultPanel {...result} investedLabel="Principal Amount" />
    </div>
  );
};

export default CompoundInterestWidget;
