"use client";

import { useMemo, useState } from "react";
import InputSlider from "./InputSlider";
import ResultPanel from "./ResultPanel";
import { calculateSIP } from "@/lib/calculations/sip";

const SIPWidget = () => {
  const [monthlyInvestment, setMonthlyInvestment] = useState(10000);
  const [annualRate, setAnnualRate] = useState(12);
  const [years, setYears] = useState(10);

  const result = useMemo(
    () => calculateSIP(monthlyInvestment, annualRate, years),
    [monthlyInvestment, annualRate, years]
  );

  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      <div className="space-y-8 rounded-2xl border border-border bg-surface/40 p-6 sm:p-8 md:p-10">
        <InputSlider
          label="Monthly Investment"
          value={monthlyInvestment}
          onChange={setMonthlyInvestment}
          min={500}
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

      <ResultPanel {...result} />
    </div>
  );
};

export default SIPWidget;
