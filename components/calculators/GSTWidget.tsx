"use client";

import { useMemo, useState } from "react";
import InputSlider from "./InputSlider";
import ToggleGroup from "./ToggleGroup";
import StatCard from "./StatCard";
import StatRow from "./StatRow";
import { calculateGST, type GSTMode } from "@/lib/calculations/gst";
import { formatCurrency } from "@/lib/format";

const GSTWidget = () => {
  const [amount, setAmount] = useState(10000);
  const [rate, setRate] = useState(18);
  const [mode, setMode] = useState<GSTMode>("add");

  const result = useMemo(
    () => calculateGST(amount, rate, mode),
    [amount, rate, mode]
  );

  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      <div className="space-y-8 rounded-2xl border border-border bg-surface/40 p-6 sm:p-8 md:p-10">
        <ToggleGroup
          label="Mode"
          value={mode}
          onChange={(v) => setMode(v as GSTMode)}
          options={[
            { value: "add", label: "Add GST" },
            { value: "remove", label: "Remove GST" },
          ]}
        />
        <InputSlider
          label={mode === "add" ? "Amount (Excl. GST)" : "Amount (Incl. GST)"}
          value={amount}
          onChange={setAmount}
          min={100}
          max={10000000}
          step={100}
          prefix="₹"
        />
        <InputSlider
          label="GST Rate"
          value={rate}
          onChange={setRate}
          min={0}
          max={28}
          step={1}
          suffix="%"
        />
      </div>

      <StatCard className="space-y-4">
        <StatRow
          label="GST Amount"
          value={formatCurrency(result.gstAmount)}
          dotClassName="bg-primary"
        />
        <StatRow
          label="Base Amount"
          value={formatCurrency(result.baseAmount)}
          dotClassName="bg-muted-foreground"
        />
        <StatRow
          label="Total Amount"
          value={formatCurrency(result.totalAmount)}
          emphasis
        />
      </StatCard>
    </div>
  );
};

export default GSTWidget;
