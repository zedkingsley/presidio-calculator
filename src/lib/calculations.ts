export interface AffordabilityResult {
  year: number;
  monthlyRent: number;
  annualRent: number;
  monthlyIncome: number;
  annualIncome: number;
  percentOfIncome: number;
  tier: "affordable" | "stretched" | "unaffordable";
}

export interface Thresholds {
  affordable: number; // e.g. 30
  unaffordable: number; // e.g. 50
}

export function getTier(
  percentOfIncome: number,
  thresholds: Thresholds
): "affordable" | "stretched" | "unaffordable" {
  if (percentOfIncome <= thresholds.affordable) return "affordable";
  if (percentOfIncome <= thresholds.unaffordable) return "stretched";
  return "unaffordable";
}

export function calculateTimeline(
  startingRent: number,
  annualIncome: number,
  rentIncreaseRate: number,
  incomeGrowthRate: number,
  thresholds: Thresholds,
  years: number = 20
): AffordabilityResult[] {
  const results: AffordabilityResult[] = [];
  const currentYear = new Date().getFullYear();

  for (let i = 0; i < years; i++) {
    const monthlyRent = startingRent * Math.pow(1 + rentIncreaseRate / 100, i);
    const yearIncome = annualIncome * Math.pow(1 + incomeGrowthRate / 100, i);
    const annualRent = monthlyRent * 12;
    const monthlyIncome = yearIncome / 12;
    const percentOfIncome = (annualRent / yearIncome) * 100;

    results.push({
      year: currentYear + i,
      monthlyRent,
      annualRent,
      monthlyIncome,
      annualIncome: yearIncome,
      percentOfIncome,
      tier: getTier(percentOfIncome, thresholds),
    });
  }

  return results;
}

export function getYearsUntilTier(
  timeline: AffordabilityResult[],
  tier: "stretched" | "unaffordable"
): number | null {
  const idx = timeline.findIndex((r) => r.tier === tier || (tier === "stretched" && r.tier === "unaffordable"));
  if (idx === -1) return null;
  if (idx === 0) return 0;
  return idx;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}
