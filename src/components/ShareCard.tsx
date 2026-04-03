"use client";

import { useRef, useCallback, useState } from "react";
import { toPng } from "html-to-image";
import { formatCurrency, formatPercent, Thresholds, calculateTimeline, getYearsUntilTier } from "../lib/calculations";
import { Listing } from "../data/listings";

interface ShareCardProps {
  income: number;
  listing: Listing | null;
  customRent: number | null;
  rentIncrease: number;
  incomeGrowth: number;
  thresholds: Thresholds;
}

export default function ShareCard({
  income,
  listing,
  customRent,
  rentIncrease,
  incomeGrowth,
  thresholds,
}: ShareCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [generating, setGenerating] = useState(false);

  const rent = customRent ?? listing?.rent ?? 0;
  const percentOfIncome = ((rent * 12) / income) * 100;

  const timeline = calculateTimeline(rent, income, rentIncrease, incomeGrowth, thresholds, 20);
  const yearsUntilUnaffordable = getYearsUntilTier(timeline, "unaffordable");
  const yearsUntilStretched = getYearsUntilTier(timeline, "stretched");

  const yearsToSum = yearsUntilUnaffordable ?? timeline.length;
  const cumulativeRent = timeline.slice(0, yearsToSum).reduce((sum, row) => sum + row.annualRent, 0);

  let heroNumber: string;
  let heroMessage: string;
  if (yearsUntilUnaffordable === 0) {
    heroNumber = "Now";
    heroMessage = "Already unaffordable.";
  } else if (yearsUntilUnaffordable === null) {
    heroNumber = "20+";
    heroMessage = "Stays affordable for the foreseeable future.";
  } else {
    heroNumber = `${yearsUntilUnaffordable}`;
    heroMessage = "years until unaffordable";
  }

  let kickerLine: string | null = null;
  if (yearsUntilUnaffordable === 0) {
    kickerLine = "This unit is already out of reach.";
  } else if (yearsUntilUnaffordable !== null) {
    if (yearsUntilUnaffordable <= 3) kickerLine = "You'd barely finish unpacking.";
    else if (yearsUntilUnaffordable <= 7) kickerLine = "Your kindergartner won't finish elementary school here.";
    else if (yearsUntilUnaffordable <= 12) kickerLine = "Your newborn won't make it to middle school.";
    else if (yearsUntilUnaffordable <= 18) kickerLine = "Your baby won't graduate high school in this home.";
    else kickerLine = "Even with a comfortable income, the clock is still ticking.";
  }

  const tierColor = percentOfIncome <= thresholds.affordable
    ? "#4ade80"
    : percentOfIncome <= thresholds.unaffordable
    ? "#facc15"
    : "#f87171";

  const heroColor = yearsUntilUnaffordable === 0
    ? "#f87171"
    : yearsUntilUnaffordable === null
    ? "#4ade80"
    : yearsUntilUnaffordable <= 5
    ? "#f87171"
    : yearsUntilUnaffordable <= 10
    ? "#facc15"
    : "#4ade80";

  const unitLabel = listing
    ? `${listing.unitType} · ${listing.area}`
    : "Custom rent";

  const handleShare = useCallback(async () => {
    if (!cardRef.current) return;
    setGenerating(true);

    try {
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 2,
        backgroundColor: "#0a0a0a",
      });

      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], "presidio-rent-clock.png", { type: "image/png" });

      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: "The Presidio Rent Clock",
          text: `At $${income.toLocaleString()}/yr income, this Presidio unit becomes unaffordable in ${heroNumber} years.`,
          files: [file],
        });
      } else {
        const link = document.createElement("a");
        link.download = "presidio-rent-clock.png";
        link.href = dataUrl;
        link.click();
      }
    } catch (err) {
      console.error("Share failed:", err);
      navigator.clipboard.writeText(window.location.href);
    } finally {
      setGenerating(false);
    }
  }, [income, heroNumber]);

  return (
    <div className="space-y-3">
      {/* Hidden card rendered off-screen for image capture */}
      <div style={{ position: "absolute", left: "-9999px", top: 0 }} aria-hidden="true">
        <div
          ref={cardRef}
          style={{
            width: 540,
            padding: "40px 48px",
            background: "linear-gradient(180deg, #0a0a0a 0%, #111111 100%)",
            fontFamily: "'Playfair Display', 'Inter', serif",
            color: "#e5e5e5",
            borderRadius: 16,
            border: "1px solid #333",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div style={{ fontSize: 18, fontWeight: 900, letterSpacing: "-0.02em", lineHeight: 1.2 }}>
              The Presidio{" "}
              <span style={{ color: "#d4a853", fontStyle: "italic" }}>Rent Clock</span>
            </div>
          </div>

          <div style={{ textAlign: "center", marginBottom: 8 }}>
            <span style={{ fontSize: 11, color: "#888", textTransform: "uppercase", letterSpacing: "0.15em" }}>Income </span>
            <span style={{ fontSize: 16, fontWeight: 600, color: "#e5e5e5" }}>{formatCurrency(income)}</span>
            <span style={{ fontSize: 11, color: "#888" }}>/yr</span>
          </div>

          <div style={{ textAlign: "center", marginBottom: 24, fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, flexWrap: "wrap" }}>
            <span style={{ fontWeight: 600, color: "#e5e5e5" }}>{unitLabel}</span>
            <span style={{ color: "#555" }}>·</span>
            <span style={{ fontWeight: 600, color: "#e5e5e5" }}>{formatCurrency(rent)}<span style={{ fontSize: 11, color: "#888" }}>/mo</span></span>
            <span style={{
              fontSize: 12,
              fontFamily: "'JetBrains Mono', monospace",
              padding: "2px 8px",
              borderRadius: 999,
              backgroundColor: `${tierColor}22`,
              color: tierColor,
            }}>
              {formatPercent(percentOfIncome)}
            </span>
          </div>

          <div style={{ textAlign: "center", marginBottom: 4 }}>
            <div style={{ fontSize: 96, fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1, color: heroColor }}>
              {heroNumber}
            </div>
            <div style={{ fontSize: 16, color: "#999", marginTop: 6 }}>{heroMessage}</div>
          </div>

          {kickerLine && (
            <div style={{ textAlign: "center", fontSize: 14, color: "#777", fontStyle: "italic", marginTop: 6 }}>
              {kickerLine}
            </div>
          )}

          {cumulativeRent > 0 && yearsUntilUnaffordable !== null && yearsUntilUnaffordable > 0 && (
            <div style={{ textAlign: "center", fontSize: 13, color: "#888", marginTop: 10 }}>
              You'll pay <span style={{ fontWeight: 600, color: "#e5e5e5" }}>{formatCurrency(cumulativeRent)}</span> in rent before you're priced out.
            </div>
          )}

          <div style={{ textAlign: "center", fontSize: 12, color: "#666", marginTop: 16, borderTop: "1px solid #222", paddingTop: 14 }}>
            {yearsUntilStretched !== null && yearsUntilStretched > 0 && (
              <div style={{ marginBottom: 6 }}>
                <span style={{ color: "#facc15", fontWeight: 600 }}>{yearsUntilStretched}</span>{" "}
                years until cost-burdened
              </div>
            )}
            <div style={{ color: "#555" }}>
              {rentIncrease}% annual rent increase · {incomeGrowth}% income growth
            </div>
            <div style={{ color: "#444", marginTop: 8, fontSize: 11 }}>
              presidioaffordabilitycrisis.com
            </div>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <button
        onClick={handleShare}
        disabled={generating}
        className="w-full bg-surface border border-border rounded-xl py-3 text-sm text-text-muted hover:text-accent hover:border-accent/30 transition-all cursor-pointer disabled:opacity-50"
      >
        {generating ? "Generating..." : "📸 Share as image"}
      </button>
      <button
        onClick={() => navigator.clipboard.writeText(window.location.href)}
        className="w-full bg-surface border border-border rounded-xl py-3 text-sm text-text-muted hover:text-accent hover:border-accent/30 transition-all cursor-pointer"
      >
        📋 Copy link
      </button>
    </div>
  );
}
