"use client";

import { useMemo, useState } from "react";
import InputSlider from "./InputSlider";
import StatCard from "./StatCard";
import StatRow from "./StatRow";
import { calculateInHandSalary } from "@/lib/calculations/inHandSalary";
import { formatCurrency } from "@/lib/format";

const InHandSalaryWidget = () => {
  const [annualCTC, setAnnualCTC] = useState(1200000);

  const result = useMemo(() => calculateInHandSalary(annualCTC), [annualCTC]);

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
          Based on standard assumptions: 50% basic salary, 12% PF on both
          sides, and a flat professional tax — your actual payslip structure
          may differ.
        </p>
      </div>

      <StatCard className="space-y-4">
        <StatRow
          label="Monthly In-Hand"
          value={formatCurrency(result.inHandMonthly)}
          dotClassName="bg-primary"
          emphasis
        />
        <StatRow
          label="Basic Salary (Annual)"
          value={formatCurrency(result.basic)}
          dotClassName="bg-muted-foreground"
        />
        <StatRow
          label="Employee PF Contribution"
          value={formatCurrency(result.employeePF)}
          dotClassName="bg-muted-foreground"
        />
        <StatRow
          label="Income Tax"
          value={formatCurrency(result.incomeTax)}
          dotClassName="bg-danger"
        />
        <StatRow
          label="Professional Tax"
          value={formatCurrency(result.professionalTax)}
          dotClassName="bg-muted-foreground"
        />
      </StatCard>
    </div>
  );
};

export default InHandSalaryWidget;
