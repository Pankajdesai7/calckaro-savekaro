"use client";

import { useEffect, useState } from "react";
import { formatCurrency } from "@/lib/format";

const TARGET_PERCENT = 68;
const TARGET_VALUE = 2323391;
const DURATION = 1500;
const RADIUS = 80;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const HeroVisual = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let start: number | null = null;
    let frame: number;

    const step = (timestamp: number) => {
      if (start === null) start = timestamp;
      const elapsed = timestamp - start;
      const ratio = Math.min(1, elapsed / DURATION);
      // ease-out cubic, so the count-up decelerates into place rather than stopping abruptly
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(eased);
      if (ratio < 1) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, []);

  const percent = TARGET_PERCENT * progress;
  const value = TARGET_VALUE * progress;
  const offset = CIRCUMFERENCE - (percent / 100) * CIRCUMFERENCE;

  return (
    <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
      <div className="absolute h-full w-full rounded-full bg-primary/10 blur-3xl" />
      <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
        <circle
          cx="100"
          cy="100"
          r={RADIUS}
          strokeWidth="14"
          className="fill-none stroke-border"
        />
        <circle
          cx="100"
          cy="100"
          r={RADIUS}
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          className="fill-none stroke-primary"
        />
      </svg>
      <div className="absolute flex flex-col items-center text-center">
        <span className="text-xs uppercase tracking-wide text-muted-foreground">
          Wealth Gain
        </span>
        <span className="font-heading text-4xl font-bold text-primary">
          {Math.round(percent)}%
        </span>
        <span className="mt-1 font-mono text-sm text-foreground">
          {formatCurrency(value)}
        </span>
      </div>
    </div>
  );
};

export default HeroVisual;
