"use client";

import { useMemo, useState } from "react";
import InputSlider from "./InputSlider";
import { calculateCAGR } from "@/lib/calculations/cagr";
import { formatCurrency, formatPercent } from "@/lib/format";

const CAGRWidget = () => {
  const [initialValue, setInitialValue] = useState(100000);
  const [finalValue, setFinalValue] = useState(250000);
  const [years, setYears] = useState(5);

  const result = useMemo(
    () => calculateCAGR(initialValue, finalValue, years),
    [initialValue, finalValue, years]
  );

  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      <div className="space-y-8 rounded-2xl border border-border bg-surface/40 p-6 sm:p-8 md:p-10">
        <InputSlider
          label="Initial Value"
          value={initialValue}
          onChange={setInitialValue}
          min={1000}
          max={5000000}
          step={1000}
          prefix="₹"
        />
        <InputSlider
          label="Final Value"
          value={finalValue}
          onChange={setFinalValue}
          min={1000}
          max={10000000}
          step={1000}
          prefix="₹"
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

      <div className="flex flex-col items-center justify-center gap-6 rounded-2xl border border-border bg-surface/40 p-6 text-center sm:p-8 md:p-10">
        <span className="text-sm uppercase tracking-wide text-muted-foreground">
          Compound Annual Growth Rate
        </span>
        <span className="font-heading text-6xl font-bold text-primary sm:text-7xl">
          {formatPercent(result.cagrPercent)}
        </span>
        <div className="mt-2 flex gap-10 text-base">
          <div>
            <p className="text-muted-foreground">Absolute Growth</p>
            <p className="font-mono text-lg font-semibold text-foreground">
              {formatCurrency(result.absoluteGrowth)}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Total Growth</p>
            <p className="font-mono text-lg font-semibold text-foreground">
              {formatPercent(result.absoluteGrowthPercent)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CAGRWidget;
