"use client";

import { Listing, listings } from "../data/listings";
import { getTier, Thresholds } from "../lib/calculations";
import ListingCard from "./ListingCard";

interface ListingsGridProps {
  income: number;
  thresholds: Thresholds;
  selectedListing: Listing | null;
  onSelectListing: (listing: Listing) => void;
  customRent: number | null;
  onCustomRentChange: (rent: number | null) => void;
}

export default function ListingsGrid({
  income,
  thresholds,
  selectedListing,
  onSelectListing,
  customRent,
  onCustomRentChange,
}: ListingsGridProps) {
  const categorized = {
    affordable: [] as Listing[],
    stretched: [] as Listing[],
    unaffordable: [] as Listing[],
  };

  listings.forEach((listing) => {
    const percent = ((listing.rent * 12) / income) * 100;
    const tier = getTier(percent, thresholds);
    categorized[tier].push(listing);
  });

  // Affordable: highest first (best you can get). Stretched/Unaffordable: lowest first (closest to reachable).
  categorized.affordable.sort((a, b) => b.rent - a.rent);
  categorized.stretched.sort((a, b) => a.rent - b.rent);
  categorized.unaffordable.sort((a, b) => a.rent - b.rent);

  const columns = [
    {
      key: "affordable" as const,
      label: "Affordable",
      sublabel: `≤${thresholds.affordable}% of income`,
      icon: "✅",
      emptyMessage:
        "No Presidio units are affordable at this income. Not one.",
      color: "text-green",
      borderColor: "border-green/20",
    },
    {
      key: "stretched" as const,
      label: "Stretched",
      sublabel: `${thresholds.affordable}–${thresholds.unaffordable}% of income`,
      icon: "⚠️",
      emptyMessage: "Nothing in the stretched zone either.",
      color: "text-yellow",
      borderColor: "border-yellow/20",
    },
    {
      key: "unaffordable" as const,
      label: "Unaffordable",
      sublabel: `>${thresholds.unaffordable}% of income`,
      icon: "🔴",
      emptyMessage: "Everything is affordable — for now.",
      color: "text-red",
      borderColor: "border-red/20",
    },
  ];

  return (
    <div>
      {/* Custom rent input */}
      <div className="mb-8 text-center">
        <button
          onClick={() => {
            if (customRent !== null) {
              onCustomRentChange(null);
            } else {
              onCustomRentChange(3500);
            }
          }}
          className="text-sm text-text-muted hover:text-accent transition-colors cursor-pointer border-b border-dashed border-text-dim/30 pb-0.5"
        >
          {customRent !== null
            ? "← Back to listings"
            : "Already live here? Enter your rent →"}
        </button>
        {customRent !== null && (
          <div className="mt-4 flex items-center justify-center gap-2">
            <span className="text-text-dim text-lg">$</span>
            <input
              type="number"
              value={customRent}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (val > 0) onCustomRentChange(val);
              }}
              className="w-32 bg-surface border border-border rounded-lg px-3 py-2 text-xl font-display text-text text-center focus:outline-none focus:border-accent/50"
            />
            <span className="text-text-dim text-sm">/month</span>
          </div>
        )}
      </div>

      {customRent === null && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {columns.map((col) => (
            <div key={col.key}>
              <div className={`mb-4 pb-3 border-b ${col.borderColor}`}>
                <h3 className={`font-display font-semibold text-lg ${col.color}`}>
                  {col.icon} {col.label}
                </h3>
                <p className="text-xs text-text-dim mt-1">{col.sublabel}</p>
              </div>
              <div className="space-y-3">
                {categorized[col.key].length === 0 ? (
                  <div className="py-8 px-4 text-center">
                    <p className="text-text-dim text-sm italic leading-relaxed">
                      {col.emptyMessage}
                    </p>
                  </div>
                ) : (
                  categorized[col.key].map((listing) => (
                    <ListingCard
                      key={listing.id}
                      listing={listing}
                      income={income}
                      thresholds={thresholds}
                      isSelected={selectedListing?.id === listing.id}
                      onClick={() => onSelectListing(listing)}
                    />
                  ))
                )}
              </div>
              <div className="mt-3 text-center">
                <span className="text-xs font-mono text-text-dim">
                  {categorized[col.key].length} unit
                  {categorized[col.key].length !== 1 ? "s" : ""}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
