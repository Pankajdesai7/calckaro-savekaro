"use client";

import { useMemo, useState } from "react";
import InputSlider from "./InputSlider";
import ResultPanel from "./ResultPanel";
import { calculatePPF } from "@/lib/calculations/ppf";

const PPFWidget = () => {
  const [yearlyInvestment, setYearlyInvestment] = useState(150000);
  const [annualRate, setAnnualRate] = useState(7.1);
  const [years, setYears] = useState(15);

  const result = useMemo(
    () => calculatePPF(yearlyInvestment, annualRate, years),
    [yearlyInvestment, annualRate, years]
  );

  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      <div className="space-y-8 rounded-2xl border border-border bg-surface/40 p-6 sm:p-8 md:p-10">
        <InputSlider
          label="Yearly Investment"
          value={yearlyInvestment}
          onChange={setYearlyInvestment}
          min={500}
          max={150000}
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
          min={15}
          max={50}
          step={1}
          suffix="Yr"
        />
      </div>

      <ResultPanel {...result} investedLabel="Total Invested" />
    </div>
  );
};

export default PPFWidget;
