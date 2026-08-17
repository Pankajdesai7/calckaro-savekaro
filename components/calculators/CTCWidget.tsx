"use client";

import { useMemo, useState } from "react";
import InputSlider from "./InputSlider";
import StatCard from "./StatCard";
import StatRow from "./StatRow";
import { calculateCTCBreakdown } from "@/lib/calculations/ctcBreakdown";
import { formatCurrency } from "@/lib/format";

const CTCWidget = () => {
  const [annualCTC, setAnnualCTC] = useState(1200000);

  const result = useMemo(() => calculateCTCBreakdown(annualCTC), [annualCTC]);

  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      <div className="space-y-8 rounded-2xl border border-border bg-surface/40 p-6 sm:p-8 md:p-10">
        <InputSlider
          label="Annual CTC"
          value={annualCTC}
          onChange={setAnnualCTC}
          min={200000}
          max={10000000}
          step={10000}
          prefix="₹"
        />
        <p className="text-xs text-muted-foreground">
          A standard breakdown assumption — actual CTC structures vary
          significantly between companies.
        </p>
      </div>

      <StatCard className="space-y-4">
        <StatRow
          label="Basic Salary"
          value={formatCurrency(result.basic)}
          dotClassName="bg-primary"
        />
        <StatRow
          label="HRA"
          value={formatCurrency(result.hra)}
          dotClassName="bg-muted-foreground"
        />
        <StatRow
          label="Employer PF Contribution"
          value={formatCurrency(result.employerPF)}
          dotClassName="bg-muted-foreground"
        />
        <StatRow
          label="Gratuity"
          value={formatCurrency(result.gratuity)}
          dotClassName="bg-muted-foreground"
        />
        <StatRow
          label="Other Allowances"
          value={formatCurrency(result.otherAllowances)}
          dotClassName="bg-muted-foreground"
          emphasis
        />
      </StatCard>
    </div>
  );
};

export default CTCWidget;
