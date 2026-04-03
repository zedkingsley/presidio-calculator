"use client";

import { Listing } from "../data/listings";
import { formatCurrency, formatPercent, getTier, Thresholds } from "../lib/calculations";

interface ListingCardProps {
  listing: Listing;
  income: number;
  thresholds: Thresholds;
  isSelected: boolean;
  onClick: () => void;
}

export default function ListingCard({
  listing,
  income,
  thresholds,
  isSelected,
  onClick,
}: ListingCardProps) {
  const annualRent = listing.rent * 12;
  const percentOfIncome = (annualRent / income) * 100;
  const tier = getTier(percentOfIncome, thresholds);

  const tierColors = {
    affordable: {
      bg: "bg-green-bg",
      border: "border-green-border",
      badge: "bg-green/15 text-green",
      accent: "text-green",
    },
    stretched: {
      bg: "bg-yellow-bg",
      border: "border-yellow-border",
      badge: "bg-yellow/15 text-yellow",
      accent: "text-yellow",
    },
    unaffordable: {
      bg: "bg-red-bg",
      border: "border-red-border",
      badge: "bg-red/15 text-red",
      accent: "text-red",
    },
  };

  const colors = tierColors[tier];

  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 rounded-lg border transition-all cursor-pointer group ${
        isSelected
          ? `${colors.bg} ${colors.border} border-2 scale-[1.02]`
          : `bg-surface border-border hover:${colors.bg} hover:border-border`
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <div className="font-semibold text-text text-[15px]">
            {listing.unitType}
          </div>
          <div className="text-xs text-text-muted mt-0.5">{listing.area}</div>
        </div>
        <span
          className={`text-xs font-mono font-medium px-2 py-0.5 rounded-full ${colors.badge} shrink-0`}
        >
          {formatPercent(percentOfIncome)}
        </span>
      </div>
      <div className="flex items-baseline justify-between mt-3">
        <span className="text-xl font-display font-semibold text-text">
          {formatCurrency(listing.rent)}
        </span>
        <span className="text-xs text-text-dim">/month</span>
      </div>
      <p className="text-xs text-text-dim mt-2 leading-relaxed">
        {listing.description}
      </p>
    </button>
  );
}
