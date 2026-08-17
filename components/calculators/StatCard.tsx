import type { ReactNode } from "react";

const StatCard = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div
    className={`rounded-2xl border border-border bg-surface/40 p-6 sm:p-8 md:p-10 ${className}`}
  >
    {children}
  </div>
);

export default StatCard;
