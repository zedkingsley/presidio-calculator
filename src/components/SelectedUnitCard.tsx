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
    affordable: "text-green",
    stretched: "text-yellow",
    unaffordable: "text-red",
  };

  if (customRent !== null) {
    return (
      <div className="flex items-center justify-center gap-3 flex-wrap">
        <div className="flex items-center gap-1.5">
          <span className="text-text-dim text-xs uppercase tracking-[0.15em]">Rent</span>
          <span className="text-text-dim">$</span>
          <input
            type="number"
            value={customRent}
            onChange={(e) => {
              const val = Number(e.target.value);
              if (val > 0) onCustomRentChange(val);
            }}
            className="w-24 bg-surface border border-border rounded-md px-2 py-1 text-base font-display text-text text-center focus:outline-none focus:border-accent/50"
          />
          <span className="text-text-dim text-xs">/mo</span>
        </div>
        <span className={`text-sm font-mono ${tierColors[tier]}`}>
          {formatPercent(percentOfIncome)}
        </span>
        <button
          onClick={onChangeUnit}
          className="text-xs text-text-muted hover:text-accent transition-colors cursor-pointer underline underline-offset-2"
        >
          browse units
        </button>
      </div>
    );
  }

  if (!listing) return null;

  return (
    <div className="flex items-center justify-center gap-2 flex-wrap text-center">
      <span className="font-semibold text-text">{listing.unitType}</span>
      <span className="text-text-dim">·</span>
      <span className="text-text-muted">{listing.area}</span>
      <span className="text-text-dim">·</span>
      <span className="font-display font-semibold text-text">{formatCurrency(listing.rent)}<span className="text-text-dim text-xs">/mo</span></span>
      <span className={`text-sm font-mono px-2 py-0.5 rounded-full ${tier === 'affordable' ? 'bg-green/15 text-green' : tier === 'stretched' ? 'bg-yellow/15 text-yellow' : 'bg-red/15 text-red'}`}>
        {formatPercent(percentOfIncome)}
      </span>
      <button
        onClick={onChangeUnit}
        className="text-xs text-text-muted hover:text-accent transition-colors cursor-pointer underline underline-offset-2"
      >
        change
      </button>
    </div>
  );
}
