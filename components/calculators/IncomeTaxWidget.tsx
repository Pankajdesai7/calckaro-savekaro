"use client";

import { useMemo, useState } from "react";
import InputSlider from "./InputSlider";
import StatCard from "./StatCard";
import StatRow from "./StatRow";
import { calculateIncomeTax } from "@/lib/calculations/incomeTax";
import { formatCurrency, formatPercent } from "@/lib/format";

const IncomeTaxWidget = () => {
  const [annualIncome, setAnnualIncome] = useState(1200000);

  const result = useMemo(() => calculateIncomeTax(annualIncome), [annualIncome]);

  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      <div className="space-y-8 rounded-2xl border border-border bg-surface/40 p-6 sm:p-8 md:p-10">
        <InputSlider
          label="Annual Gross Income"
          value={annualIncome}
          onChange={setAnnualIncome}
          min={300000}
          max={10000000}
          step={10000}
          prefix="₹"
        />
        <p className="text-xs text-muted-foreground">
          Calculated under the New Tax Regime with the standard ₹75,000
          deduction applied automatically. Assumes salaried income.
        </p>
      </div>

      <StatCard className="space-y-4">
        <StatRow
          label="Total Tax Payable"
          value={formatCurrency(result.totalTax)}
          dotClassName="bg-danger"
          emphasis
        />
        <StatRow
          label="Taxable Income"
          value={formatCurrency(result.taxableIncome)}
          dotClassName="bg-muted-foreground"
        />
        <StatRow
          label="Health & Education Cess"
          value={formatCurrency(result.cess)}
          dotClassName="bg-muted-foreground"
        />
        <StatRow
          label="Effective Tax Rate"
          value={formatPercent(result.effectiveRate)}
          dotClassName="bg-muted-foreground"
        />
        <StatRow
          label="Estimated In-Hand (Annual)"
          value={formatCurrency(result.inHandAnnual)}
          dotClassName="bg-primary"
        />
      </StatCard>
    </div>
  );
};

export default IncomeTaxWidget;
