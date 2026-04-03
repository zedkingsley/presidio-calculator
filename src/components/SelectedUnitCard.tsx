"use client";

import { Listing } from "../data/listings";
import { formatCurrency, formatPercent, getTier, Thresholds } from "../lib/calculations";

interface SelectedUnitCardProps {
  listing: Listing | null;
  customRent: number | null;
  income: number;
  thresholds: Thresholds;
  onChangeUnit: () => void;
  onCustomRentChange: (rent: number | null) => void;
}

export default function SelectedUnitCard({
  listing,
  customRent,
  income,
  thresholds,
  onChangeUnit,
  onCustomRentChange,
}: SelectedUnitCardProps) {
  const rent = customRent ?? listing?.rent ?? 0;
  const percentOfIncome = ((rent * 12) / income) * 100;
  const tier = getTier(percentOfIncome, thresholds);

  const tierColors = {
    affordable: {
      border: "border-green/30",
      badge: "bg-green/15 text-green",
      label: "Affordable",
    },
    stretched: {
      border: "border-yellow/30",
      badge: "bg-yellow/15 text-yellow",
      label: "Cost-burdened",
    },
    unaffordable: {
      border: "border-red/30",
      badge: "bg-red/15 text-red",
      label: "Severely cost-burdened",
    },
  };

  const colors = tierColors[tier];

  if (customRent !== null) {
    // Custom rent mode
    return (
      <div className={`bg-surface rounded-xl border-2 ${colors.border} p-5`}>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-text-dim text-lg">$</span>
            <input
              type="number"
              value={customRent}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (val > 0) onCustomRentChange(val);
              }}
              className="w-28 bg-background border border-border rounded-lg px-3 py-2 text-xl font-display text-text text-center focus:outline-none focus:border-accent/50"
            />
            <span className="text-text-dim text-sm">/month</span>
          </div>
          <div className="flex items-center gap-3">
            <span className={`text-sm font-mono px-3 py-1 rounded-full ${colors.badge}`}>
              {formatPercent(percentOfIncome)}
            </span>
            <button
              onClick={onChangeUnit}
              className="text-sm text-text-muted hover:text-accent transition-colors cursor-pointer underline underline-offset-2"
            >
              Browse units
            </button>
          </div>
        </div>
        <p className="text-xs text-text-dim mt-3">
          Your current rent • {colors.label}
        </p>
      </div>
    );
  }

  if (!listing) return null;

  // Listing selected mode
  return (
    <div className={`bg-surface rounded-xl border-2 ${colors.border} p-5`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-text text-lg">{listing.unitType}</span>
            <span className="text-text-dim">·</span>
            <span className="text-text-muted">{listing.area}</span>
          </div>
          <p className="text-sm text-text-dim">{listing.description}</p>
        </div>
        <div className="text-right shrink-0">
          <div className="text-2xl font-display font-semibold text-text">
            {formatCurrency(listing.rent)}
          </div>
          <div className="text-xs text-text-dim">/month</div>
        </div>
      </div>
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/50">
        <div className="flex items-center gap-2">
          <span className={`text-sm font-mono px-3 py-1 rounded-full ${colors.badge}`}>
            {formatPercent(percentOfIncome)} of income
          </span>
          <span className="text-xs text-text-dim">• {colors.label}</span>
        </div>
        <button
          onClick={onChangeUnit}
          className="text-sm text-text-muted hover:text-accent transition-colors cursor-pointer underline underline-offset-2"
        >
          Change unit
        </button>
      </div>
    </div>
  );
}
