"use client";

import { useMemo, useState } from "react";
import InputSlider from "./InputSlider";
import LoanResultPanel from "./LoanResultPanel";
import { calculateEMI } from "@/lib/calculations/emi";

const HomeLoanEMIWidget = () => {
  const [principal, setPrincipal] = useState(4000000);
  const [annualRate, setAnnualRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const result = useMemo(
    () => calculateEMI(principal, annualRate, years),
    [principal, annualRate, years]
  );

  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      <div className="space-y-8 rounded-2xl border border-border bg-surface/40 p-6 sm:p-8 md:p-10">
        <InputSlider
          label="Loan Amount"
          value={principal}
          onChange={setPrincipal}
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
          label="Loan Tenure"
          value={years}
          onChange={setYears}
          min={1}
          max={30}
          step={1}
          suffix="Yr"
        />
      </div>

      <LoanResultPanel {...result} principal={principal} />
    </div>
  );
};

export default HomeLoanEMIWidget;
