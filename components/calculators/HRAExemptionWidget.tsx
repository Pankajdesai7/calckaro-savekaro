"use client";

import { useMemo, useState } from "react";
import InputSlider from "./InputSlider";
import ToggleGroup from "./ToggleGroup";
import StatCard from "./StatCard";
import StatRow from "./StatRow";
import { calculateHRAExemption } from "@/lib/calculations/hra";
import { formatCurrency } from "@/lib/format";

const HRAExemptionWidget = () => {
  const [basic, setBasic] = useState(40000);
  const [hraReceived, setHraReceived] = useState(20000);
  const [rentPaid, setRentPaid] = useState(18000);
  const [cityType, setCityType] = useState<"metro" | "non-metro">("metro");

  const result = useMemo(
    () => calculateHRAExemption(basic, hraReceived, rentPaid, cityType === "metro"),
    [basic, hraReceived, rentPaid, cityType]
  );

  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      <div className="space-y-8 rounded-2xl border border-border bg-surface/40 p-6 sm:p-8 md:p-10">
        <InputSlider
          label="Basic Salary (Monthly)"
          value={basic}
          onChange={setBasic}
          min={5000}
          max={500000}
          step={1000}
          prefix="₹"
        />
        <InputSlider
          label="HRA Received (Monthly)"
          value={hraReceived}
          onChange={setHraReceived}
          min={0}
          max={250000}
          step={500}
          prefix="₹"
        />
        <InputSlider
          label="Rent Paid (Monthly)"
          value={rentPaid}
          onChange={setRentPaid}
          min={0}
          max={250000}
          step={500}
          prefix="₹"
        />
        <ToggleGroup
          label="City Type"
          value={cityType}
          onChange={(v) => setCityType(v as "metro" | "non-metro")}
          options={[
            { value: "metro", label: "Metro" },
            { value: "non-metro", label: "Non-Metro" },
          ]}
        />
      </div>

      <StatCard className="space-y-4">
        <StatRow
          label="HRA Exempt from Tax"
          value={formatCurrency(result.exemptAmount)}
          dotClassName="bg-primary"
          emphasis
        />
        <StatRow
          label="Taxable HRA"
          value={formatCurrency(result.taxableAmount)}
          dotClassName="bg-muted-foreground"
        />
      </StatCard>
    </div>
  );
};

export default HRAExemptionWidget;
