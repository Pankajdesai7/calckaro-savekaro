export const formatCurrency = (value: number) =>
  `₹${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(
    Math.round(value)
  )}`;

export const formatPercent = (value: number, digits = 1) =>
  `${value.toFixed(digits)}%`;
