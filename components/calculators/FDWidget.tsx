"use client";

import { useMemo, useState } from "react";
import InputSlider from "./InputSlider";
import ResultPanel from "./ResultPanel";
import { calculateFD } from "@/lib/calculations/fd";

const FDWidget = () => {
  const [principal, setPrincipal] = useState(100000);
  const [annualRate, setAnnualRate] = useState(7);
  const [years, setYears] = useState(5);

  const result = useMemo(
    () => calculateFD(principal, annualRate, years),
    [principal, annualRate, years]
  );

  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      <div className="space-y-8 rounded-2xl border border-border bg-surface/40 p-6 sm:p-8 md:p-10">
        <InputSlider
          label="Investment Amount"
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
          max={15}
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

      <ResultPanel {...result} investedLabel="Investment Amount" />
    </div>
  );
};

export default FDWidget;
