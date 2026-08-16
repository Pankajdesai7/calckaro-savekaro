export type CAGRResult = {
  cagrPercent: number;
  absoluteGrowth: number;
  absoluteGrowthPercent: number;
};

export function calculateCAGR(
  initialValue: number,
  finalValue: number,
  years: number
): CAGRResult {
  const cagrPercent =
    years === 0 || initialValue === 0
      ? 0
      : (Math.pow(finalValue / initialValue, 1 / years) - 1) * 100;

  const absoluteGrowth = finalValue - initialValue;
  const absoluteGrowthPercent =
    initialValue === 0 ? 0 : (absoluteGrowth / initialValue) * 100;

  return { cagrPercent, absoluteGrowth, absoluteGrowthPercent };
}
