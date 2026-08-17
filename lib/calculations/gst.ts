export type GSTMode = "add" | "remove";

export type GSTResult = {
  baseAmount: number;
  gstAmount: number;
  totalAmount: number;
};

export function calculateGST(
  amount: number,
  ratePercent: number,
  mode: GSTMode
): GSTResult {
  if (mode === "add") {
    const gstAmount = amount * (ratePercent / 100);
    return { baseAmount: amount, gstAmount, totalAmount: amount + gstAmount };
  }

  const baseAmount = amount / (1 + ratePercent / 100);
  const gstAmount = amount - baseAmount;
  return { baseAmount, gstAmount, totalAmount: amount };
}
