"use client";

import { useMemo, useState } from "react";
import InputSlider from "./InputSlider";
import ResultPanel from "./ResultPanel";
import { calculateLumpsum } from "@/lib/calculations/lumpsum";

const LumpsumWidget = () => {
  const [investment, setInvestment] = useState(100000);
  const [annualRate, setAnnualRate] = useState(12);
  const [years, setYears] = useState(10);

  const result = useMemo(
    () => calculateLumpsum(investment, annualRate, years),
    [investment, annualRate, years]
  );

  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      <div className="space-y-8 rounded-2xl border border-border bg-surface/40 p-6 sm:p-8 md:p-10">
        <InputSlider
          label="Investment Amount"
          value={investment}
          onChange={setInvestment}
          min={1000}
          max={5000000}
          step={1000}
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

      <ResultPanel {...result} investedLabel="Investment Amount" />
    </div>
  );
};

export default LumpsumWidget;
