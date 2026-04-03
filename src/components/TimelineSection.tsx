"use client";

import {
  AffordabilityResult,
  calculateTimeline,
  formatCurrency,
  formatPercent,
  getYearsUntilTier,
  Thresholds,
} from "../lib/calculations";

interface TimelineSectionProps {
  rent: number;
  income: number;
  rentIncrease: number;
  incomeGrowth: number;
  thresholds: Thresholds;
}

function TimelineBar({ timeline, thresholds }: { timeline: AffordabilityResult[]; thresholds: Thresholds }) {
  const maxPercent = Math.max(...timeline.map((r) => r.percentOfIncome));
  const scale = Math.max(maxPercent, thresholds.unaffordable + 10);
  const chartHeight = 192; // h-48 in pixels

  return (
    <div className="mt-8 mb-6">
      <div className="relative">
        {/* Threshold lines - positioned absolutely within the chart container */}
        <div 
          className="absolute left-0 right-0 border-t border-dashed border-green/50 pointer-events-none z-10"
          style={{ bottom: `${(thresholds.affordable / scale) * 100}%` }}
        >
          <span className="absolute right-0 -translate-y-full text-[10px] text-green/70 font-mono bg-background/80 px-1 rounded">
            {thresholds.affordable}%
          </span>
        </div>
        <div 
          className="absolute left-0 right-0 border-t border-dashed border-red/50 pointer-events-none z-10"
          style={{ bottom: `${(thresholds.unaffordable / scale) * 100}%` }}
        >
          <span className="absolute right-0 -translate-y-full text-[10px] text-red/70 font-mono bg-background/80 px-1 rounded">
            {thresholds.unaffordable}%
          </span>
        </div>

        {/* Bar chart */}
        <div className="flex items-end gap-[2px] h-48">
          {timeline.map((row, i) => {
            const height = (row.percentOfIncome / scale) * 100;
            let color = "bg-green";
            if (row.percentOfIncome > thresholds.unaffordable) color = "bg-red";
            else if (row.percentOfIncome > thresholds.affordable) color = "bg-yellow";

            return (
              <div
                key={row.year}
                className="flex-1 flex flex-col items-center justify-end h-full group relative"
              >
                {/* Tooltip */}
                <div className="absolute bottom-full mb-2 hidden group-hover:block z-20">
                  <div className="bg-surface border border-border rounded-lg px-3 py-2 text-xs whitespace-nowrap shadow-xl">
                    <div className="font-semibold">{row.year}</div>
                    <div>{formatCurrency(row.monthlyRent)}/mo</div>
                    <div className={row.tier === "unaffordable" ? "text-red" : row.tier === "stretched" ? "text-yellow" : "text-green"}>
                      {formatPercent(row.percentOfIncome)} of income
                    </div>
                  </div>
                </div>
                <div
                  className={`w-full rounded-t-sm ${color} transition-all duration-300 min-h-[2px] opacity-80 hover:opacity-100`}
                  style={{ height: `${height}%` }}
                />
              </div>
            );
          })}
        </div>

        {/* Year labels below chart */}
        <div className="flex gap-[2px] mt-1">
          {timeline.map((row, i) => (
            <div key={row.year} className="flex-1 text-center">
              {i % 2 === 0 && (
                <span className="text-[9px] text-text-dim font-mono">
                  {String(row.year).slice(2)}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TimelineSection({
  rent,
  income,
  rentIncrease,
  incomeGrowth,
  thresholds,
}: TimelineSectionProps) {
  const timeline = calculateTimeline(
    rent,
    income,
    rentIncrease,
    incomeGrowth,
    thresholds,
    20
  );

  const yearsUntilStretched = getYearsUntilTier(timeline, "stretched");
  const yearsUntilUnaffordable = getYearsUntilTier(timeline, "unaffordable");
  const currentTier = timeline[0]?.tier;

  // Hero message
  let heroNumber: string;
  let heroMessage: string;

  if (yearsUntilUnaffordable === 0) {
    heroNumber = "Now";
    heroMessage = "This unit is already unaffordable.";
  } else if (yearsUntilUnaffordable === null) {
    heroNumber = "20+";
    heroMessage = "This unit stays affordable for the foreseeable future.";
  } else {
    heroNumber = `${yearsUntilUnaffordable}`;
    heroMessage = `years until this unit becomes unaffordable`;
  }

  // Sub-milestones
  const milestones: string[] = [];
  if (currentTier === "stretched") {
    milestones.push("Already cost-burdened today");
  } else if (currentTier === "unaffordable") {
    milestones.push("Already severely cost-burdened today");
  }
  if (yearsUntilStretched !== null && yearsUntilStretched > 0) {
    milestones.push(
      `Crosses ${thresholds.affordable}% by ${timeline[yearsUntilStretched].year}`
    );
  }
  if (yearsUntilUnaffordable !== null && yearsUntilUnaffordable > 0) {
    milestones.push(
      `Severely cost-burdened by ${timeline[yearsUntilUnaffordable].year}`
    );
  }

  // Find when it crosses 40%
  const crosses40 = timeline.find((r) => r.percentOfIncome > 40);
  if (crosses40 && crosses40.year !== timeline[0].year) {
    milestones.push(`Crosses 40% by ${crosses40.year}`);
  }

  milestones.sort();

  return (
    <div id="timeline" className="scroll-mt-8">
      {/* Hero number */}
      <div className="text-center py-10 md:py-14">
        <div className="font-display font-black text-7xl md:text-9xl tracking-tight">
          <span
            className={
              yearsUntilUnaffordable === 0
                ? "text-red"
                : yearsUntilUnaffordable === null
                ? "text-green"
                : yearsUntilUnaffordable <= 5
                ? "text-red"
                : yearsUntilUnaffordable <= 10
                ? "text-yellow"
                : "text-green"
            }
          >
            {heroNumber}
          </span>
        </div>
        <p className="text-text-muted text-lg md:text-xl mt-3 max-w-md mx-auto">
          {heroMessage}
        </p>
        {milestones.length > 0 && (
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {milestones.map((m, i) => (
              <span
                key={i}
                className="text-xs bg-surface border border-border rounded-full px-3 py-1 text-text-dim"
              >
                {m}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Visual bar chart */}
      <TimelineBar timeline={timeline} thresholds={thresholds} />

      {/* Year-by-year table */}
      <div className="mt-8 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-text-dim text-xs uppercase tracking-wider">
              <th className="text-left py-3 px-2 font-medium">Year</th>
              <th className="text-right py-3 px-2 font-medium">Rent/mo</th>
              <th className="text-right py-3 px-2 font-medium hidden sm:table-cell">
                Income/mo
              </th>
              <th className="text-right py-3 px-2 font-medium">% Income</th>
              <th className="text-center py-3 px-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {timeline.map((row, i) => {
              const statusIcon =
                row.tier === "affordable"
                  ? "✅"
                  : row.tier === "stretched"
                  ? "⚠️"
                  : "🔴";
              const rowColor =
                row.tier === "unaffordable"
                  ? "text-red/80"
                  : row.tier === "stretched"
                  ? "text-yellow/80"
                  : "text-text";

              return (
                <tr
                  key={row.year}
                  className={`border-b border-border/50 ${
                    i === 0 ? "bg-surface" : ""
                  } hover:bg-surface-hover transition-colors`}
                >
                  <td className={`py-2.5 px-2 font-mono text-xs ${rowColor}`}>
                    {row.year}
                    {i === 0 && (
                      <span className="ml-1.5 text-[10px] text-text-dim">
                        now
                      </span>
                    )}
                  </td>
                  <td className={`py-2.5 px-2 text-right font-mono ${rowColor}`}>
                    {formatCurrency(row.monthlyRent)}
                  </td>
                  <td
                    className={`py-2.5 px-2 text-right font-mono hidden sm:table-cell ${rowColor}`}
                  >
                    {formatCurrency(row.monthlyIncome)}
                  </td>
                  <td className={`py-2.5 px-2 text-right font-mono font-medium ${rowColor}`}>
                    {formatPercent(row.percentOfIncome)}
                  </td>
                  <td className="py-2.5 px-2 text-center text-sm">
                    {statusIcon}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
