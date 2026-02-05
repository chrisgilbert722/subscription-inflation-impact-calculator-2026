export interface SubscriptionInflationInput {
  monthlySubscriptionTotal: string;
  annualIncreaseRate: string;
  timeHorizon: string;
  subscriptionGrowth: string;
}

export interface SubscriptionInflationResult {
  totalCostLow: number;
  totalCostHigh: number;
  monthlyAtEndLow: number;
  monthlyAtEndHigh: number;
  inflationImpactLow: number;
  inflationImpactHigh: number;
}

export interface BreakdownRow {
  label: string;
  currentMonthly: number;
  rateLow: number;
  rateHigh: number;
  endMonthlyLow: number;
  endMonthlyHigh: number;
  totalCostLow: number;
  totalCostHigh: number;
  inflationImpactLow: number;
  inflationImpactHigh: number;
}

export const monthlyTiers = [
  { value: "25", label: "$25/mo" },
  { value: "50", label: "$50/mo" },
  { value: "100", label: "$100/mo" },
  { value: "200", label: "$200/mo" },
  { value: "400", label: "$400/mo" },
];

export const annualIncreaseRates = [
  { value: "low", label: "Low (2-3%)" },
  { value: "moderate", label: "Moderate (4-6%)" },
  { value: "average", label: "Average (6-8%)" },
  { value: "high", label: "High (8-12%)" },
  { value: "very-high", label: "Very High (12-18%)" },
];

export const timeHorizons = [
  { value: "1", label: "1 Year" },
  { value: "3", label: "3 Years" },
  { value: "5", label: "5 Years" },
  { value: "10", label: "10 Years" },
];

export const subscriptionGrowthOptions = [
  { value: "none", label: "None (1.0x)" },
  { value: "slow", label: "Slow (1.05-1.1x)" },
  { value: "moderate", label: "Moderate (1.1-1.2x)" },
  { value: "fast", label: "Fast (1.2-1.4x)" },
];

function getRateRange(rate: string): [number, number] {
  switch (rate) {
    case "low": return [0.02, 0.03];
    case "moderate": return [0.04, 0.06];
    case "average": return [0.06, 0.08];
    case "high": return [0.08, 0.12];
    case "very-high": return [0.12, 0.18];
    default: return [0.06, 0.08];
  }
}

function getGrowthRange(growth: string): [number, number] {
  switch (growth) {
    case "none": return [1.0, 1.0];
    case "slow": return [1.05, 1.1];
    case "moderate": return [1.1, 1.2];
    case "fast": return [1.2, 1.4];
    default: return [1.0, 1.0];
  }
}

function computeScenario(
  monthlyBase: number,
  annualRate: number,
  years: number,
  growthMultiplier: number
): { totalCost: number; monthlyAtEnd: number; inflationImpact: number } {
  let totalCost = 0;
  let currentMonthly = monthlyBase;

  for (let y = 0; y < years; y++) {
    const yearlySpend = currentMonthly * 12;
    totalCost += yearlySpend;
    currentMonthly = currentMonthly * (1 + annualRate);
    if (y < years - 1) {
      currentMonthly = currentMonthly * Math.pow(growthMultiplier, 1 / years);
    }
  }

  const baselineTotalCost = monthlyBase * 12 * years;
  const inflationImpact = totalCost - baselineTotalCost;
  const monthlyAtEnd = currentMonthly;

  return { totalCost, monthlyAtEnd, inflationImpact };
}

export function calculateSubscriptionInflation(
  input: SubscriptionInflationInput
): SubscriptionInflationResult {
  const monthly = parseFloat(input.monthlySubscriptionTotal) || 100;
  const years = parseInt(input.timeHorizon, 10) || 5;
  const [rateLow, rateHigh] = getRateRange(input.annualIncreaseRate);
  const [growthLow, growthHigh] = getGrowthRange(input.subscriptionGrowth);

  const low = computeScenario(monthly, rateLow, years, growthLow);
  const high = computeScenario(monthly, rateHigh, years, growthHigh);

  return {
    totalCostLow: Math.round(low.totalCost),
    totalCostHigh: Math.round(high.totalCost),
    monthlyAtEndLow: Math.round(low.monthlyAtEnd * 100) / 100,
    monthlyAtEndHigh: Math.round(high.monthlyAtEnd * 100) / 100,
    inflationImpactLow: Math.round(low.inflationImpact),
    inflationImpactHigh: Math.round(high.inflationImpact),
  };
}

export function generateBreakdownRows(
  input: SubscriptionInflationInput
): BreakdownRow[] {
  const monthly = parseFloat(input.monthlySubscriptionTotal) || 100;
  const years = parseInt(input.timeHorizon, 10) || 5;
  const [rateLow, rateHigh] = getRateRange(input.annualIncreaseRate);
  const [growthLow, growthHigh] = getGrowthRange(input.subscriptionGrowth);

  const rows: BreakdownRow[] = [];

  for (let y = 1; y <= years; y++) {
    const endMonthlyLow = monthly * Math.pow(1 + rateLow, y) * Math.pow(growthLow, y / years);
    const endMonthlyHigh = monthly * Math.pow(1 + rateHigh, y) * Math.pow(growthHigh, y / years);

    const lowScenario = computeScenario(monthly, rateLow, y, growthLow);
    const highScenario = computeScenario(monthly, rateHigh, y, growthHigh);

    rows.push({
      label: "Year " + y,
      currentMonthly: monthly,
      rateLow,
      rateHigh,
      endMonthlyLow: Math.round(endMonthlyLow * 100) / 100,
      endMonthlyHigh: Math.round(endMonthlyHigh * 100) / 100,
      totalCostLow: Math.round(lowScenario.totalCost),
      totalCostHigh: Math.round(highScenario.totalCost),
      inflationImpactLow: Math.round(lowScenario.inflationImpact),
      inflationImpactHigh: Math.round(highScenario.inflationImpact),
    });
  }

  return rows;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatCurrencyDecimal(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}
