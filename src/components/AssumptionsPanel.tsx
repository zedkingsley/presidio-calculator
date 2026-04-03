"use client";

import { useState } from "react";
import { Thresholds } from "../lib/calculations";

interface AssumptionsPanelProps {
  rentIncrease: number;
  incomeGrowth: number;
  thresholds: Thresholds;
  onRentIncreaseChange: (val: number) => void;
  onIncomeGrowthChange: (val: number) => void;
  onThresholdsChange: (thresholds: Thresholds) => void;
}

export default function AssumptionsPanel({
  rentIncrease,
  incomeGrowth,
  thresholds,
  onRentIncreaseChange,
  onIncomeGrowthChange,
  onThresholdsChange,
}: AssumptionsPanelProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <div className="bg-surface border border-border rounded-xl p-5 md:p-6">
      <h3 className="font-display font-semibold text-lg text-text mb-1">
        Assumptions
      </h3>
      <p className="text-xs text-text-dim mb-5">
        Adjust these to see how different scenarios play out.
      </p>

      {/* Rent Increase */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm text-text-muted">Annual Rent Increase</label>
          <span className="text-sm font-mono font-semibold text-accent">
            {rentIncrease}%
          </span>
        </div>
        <input
          type="range"
          min="1"
          max="15"
          step="0.5"
          value={rentIncrease}
          onChange={(e) => onRentIncreaseChange(Number(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between mt-1 text-[10px] text-text-dim font-mono">
          <span>1%</span>
          <span>SF Rent Control: 1.4%</span>
          <span>15%</span>
        </div>
        <p className="text-[11px] text-text-dim mt-2 leading-relaxed">
          The Presidio averaged 5% in FY2025. Some units saw 10% hikes in 2026.
        </p>
      </div>

      {/* Income Growth */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm text-text-muted">Annual Income Growth</label>
          <span className="text-sm font-mono font-semibold text-accent">
            {incomeGrowth}%
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="10"
          step="0.5"
          value={incomeGrowth}
          onChange={(e) => onIncomeGrowthChange(Number(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between mt-1 text-[10px] text-text-dim font-mono">
          <span>0%</span>
          <span>10%</span>
        </div>
        <p className="text-[11px] text-text-dim mt-2 leading-relaxed">
          Default 1.5% reflects typical wage growth. Adjust to see if your
          raises can keep pace with 5.5% rent hikes.
        </p>
      </div>

      {/* Advanced thresholds */}
      <button
        onClick={() => setShowAdvanced(!showAdvanced)}
        className="text-xs text-text-dim hover:text-accent transition-colors cursor-pointer"
      >
        {showAdvanced ? "▾ Hide" : "▸ Advanced"} threshold settings
      </button>

      {showAdvanced && (
        <div className="mt-4 space-y-4 pt-4 border-t border-border/50">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm text-text-muted">
                &ldquo;Affordable&rdquo; threshold
              </label>
              <span className="text-sm font-mono text-green">
                {thresholds.affordable}%
              </span>
            </div>
            <input
              type="range"
              min="20"
              max="40"
              step="5"
              value={thresholds.affordable}
              onChange={(e) =>
                onThresholdsChange({
                  ...thresholds,
                  affordable: Number(e.target.value),
                })
              }
              className="w-full"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm text-text-muted">
                &ldquo;Unaffordable&rdquo; threshold
              </label>
              <span className="text-sm font-mono text-red">
                {thresholds.unaffordable}%
              </span>
            </div>
            <input
              type="range"
              min="35"
              max="60"
              step="5"
              value={thresholds.unaffordable}
              onChange={(e) =>
                onThresholdsChange({
                  ...thresholds,
                  unaffordable: Number(e.target.value),
                })
              }
              className="w-full"
            />
          </div>
        </div>
      )}
    </div>
  );
}
