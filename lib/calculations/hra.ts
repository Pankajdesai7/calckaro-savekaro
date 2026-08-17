export type HRAResult = {
  exemptAmount: number;
  taxableAmount: number;
};

export function calculateHRAExemption(
  basicMonthly: number,
  hraReceivedMonthly: number,
  rentPaidMonthly: number,
  isMetro: boolean
): HRAResult {
  const actualHRA = hraReceivedMonthly * 12;
  const rentMinusTenPercent = Math.max(
    0,
    (rentPaidMonthly - basicMonthly * 0.1) * 12
  );
  const percentOfBasic = basicMonthly * (isMetro ? 0.5 : 0.4) * 12;

  const exemptAmount = Math.max(
    0,
    Math.min(actualHRA, rentMinusTenPercent, percentOfBasic)
  );
  const taxableAmount = actualHRA - exemptAmount;

  return { exemptAmount, taxableAmount };
}
