"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import IncomeInput from "../components/IncomeInput";
import ListingsGrid from "../components/ListingsGrid";
import SelectedUnitCard from "../components/SelectedUnitCard";
import TimelineSection from "../components/TimelineSection";
import AssumptionsPanel from "../components/AssumptionsPanel";
import ContextSection from "../components/ContextSection";
import ShareCard from "../components/ShareCard";
import { Listing } from "../data/listings";
import { Thresholds, formatCurrency } from "../lib/calculations";

function Calculator() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Parse URL params
  const initialIncome = searchParams.has("income") ? Number(searchParams.get("income")) : 180000;
  const initialRent = Number(searchParams.get("rent")) || 0;
  const initialIncrease = Number(searchParams.get("increase")) || 5.5;
  const initialGrowth = searchParams.has("growth") ? Number(searchParams.get("growth")) : 1.5;

  const [income, setIncome] = useState(initialIncome);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [customRent, setCustomRent] = useState<number | null>(
    initialRent > 0 ? initialRent : null
  );
  const [rentIncrease, setRentIncrease] = useState(initialIncrease);
  const [incomeGrowth, setIncomeGrowth] = useState(initialGrowth);
  const [thresholds, setThresholds] = useState<Thresholds>({
    affordable: 30,
    unaffordable: 50,
  });

  // Update URL params when inputs change
  const updateUrl = useCallback(() => {
    const params = new URLSearchParams();
    if (income > 0) params.set("income", String(income));
    if (customRent) params.set("rent", String(customRent));
    if (rentIncrease !== 5.5) params.set("increase", String(rentIncrease));
    if (incomeGrowth !== 1.5) params.set("growth", String(incomeGrowth));
    const qs = params.toString();
    router.replace(qs ? `?${qs}` : "/", { scroll: false });
  }, [income, customRent, rentIncrease, incomeGrowth, router]);

  useEffect(() => {
    const timer = setTimeout(updateUrl, 500);
    return () => clearTimeout(timer);
  }, [updateUrl]);

  // Active rent for timeline
  const activeRent = customRent ?? selectedListing?.rent ?? null;
  const hasSelection = activeRent !== null;

  const handleSelectListing = useCallback((listing: Listing) => {
    setSelectedListing(listing);
    setCustomRent(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCustomRentChange = useCallback((rent: number | null) => {
    setCustomRent(rent);
    if (rent !== null) {
      setSelectedListing(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleClearSelection = useCallback(() => {
    setSelectedListing(null);
    setCustomRent(null);
  }, []);

  const handleShare = useCallback(() => {
    navigator.clipboard.writeText(window.location.href);
  }, []);

  return (
    <main className="min-h-screen">
      {/* Hero — compact when unit is selected */}
      <header className={`px-4 ${hasSelection ? 'pt-8 pb-4 md:pt-12 md:pb-6' : 'pt-16 pb-10 md:pt-24 md:pb-14'}`}>
        <div className="max-w-3xl mx-auto text-center">
          <h1 className={`font-display font-black tracking-tight leading-[1.1] ${hasSelection ? 'text-2xl md:text-3xl' : 'text-4xl md:text-6xl lg:text-7xl'}`}>
            The Presidio{' '}
            <span className="text-accent">Rent Clock</span>
          </h1>
          {!hasSelection && (
            <p className="text-text-muted text-base md:text-lg mt-5 max-w-xl mx-auto leading-relaxed">
              The Presidio Trust raises rent 5–10% every year. No rent control. No
              protection. How long until it prices you out?
            </p>
          )}
        </div>
      </header>

      {/* Income Input — compact when unit is selected */}
      <section className={`px-4 ${hasSelection ? 'py-3' : 'py-8'}`}>
        <div className="max-w-md mx-auto">
          {hasSelection ? (
            <div className="text-center">
              <span className="text-text-dim text-xs uppercase tracking-[0.15em]">Income </span>
              <span className="font-display font-semibold text-text text-lg">{formatCurrency(income)}</span>
              <span className="text-text-dim text-xs">/yr</span>
              <button
                onClick={() => {
                  handleClearSelection();
                }}
                className="ml-3 text-xs text-text-muted hover:text-accent transition-colors cursor-pointer underline underline-offset-2"
              >
                edit
              </button>
            </div>
          ) : (
            <IncomeInput income={income} onIncomeChange={setIncome} />
          )}
        </div>
      </section>

      {/* After selection: Compact summary + Timeline */}
      {income > 0 && hasSelection && (
        <>
          {/* Compact inline summary */}
          <section className="px-4 pb-2">
            <div className="max-w-2xl mx-auto">
              <SelectedUnitCard
                listing={selectedListing}
                customRent={customRent}
                income={income}
                thresholds={thresholds}
                onChangeUnit={handleClearSelection}
                onCustomRentChange={handleCustomRentChange}
              />
            </div>
          </section>

          {/* Timeline (hero number + chart + table) — tight spacing */}
          <section className="px-4">
            <div className="max-w-2xl mx-auto">
              <TimelineSection
                rent={activeRent}
                income={income}
                rentIncrease={rentIncrease}
                incomeGrowth={incomeGrowth}
                thresholds={thresholds}
              />
            </div>
          </section>

          {/* Assumptions */}
          <section id="assumptions" className="scroll-mt-8 py-6 px-4">
            <div className="max-w-xl mx-auto">
              <AssumptionsPanel
                rentIncrease={rentIncrease}
                incomeGrowth={incomeGrowth}
                thresholds={thresholds}
                onRentIncreaseChange={setRentIncrease}
                onIncomeGrowthChange={setIncomeGrowth}
                onThresholdsChange={setThresholds}
              />
            </div>
          </section>

          {/* Share Card */}
          <section className="py-6 px-4">
            <div className="max-w-xl mx-auto">
              <ShareCard
                income={income}
                listing={selectedListing}
                customRent={customRent}
                rentIncrease={rentIncrease}
                incomeGrowth={incomeGrowth}
                thresholds={thresholds}
              />
            </div>
          </section>

          {/* Context */}
          <section className="py-6 px-4">
            <div className="max-w-2xl mx-auto">
              <ContextSection />
            </div>
          </section>
        </>
      )}

      {/* Before selection: Show listings grid */}
      {income > 0 && !hasSelection && (
        <>
          <section className="py-8 px-4">
            <div className="max-w-5xl mx-auto">
              <ListingsGrid
                income={income}
                thresholds={thresholds}
                selectedListing={selectedListing}
                onSelectListing={handleSelectListing}
                customRent={customRent}
                onCustomRentChange={handleCustomRentChange}
              />
            </div>
          </section>

          {/* Context (show even before selection) */}
          <section className="py-8 px-4">
            <div className="max-w-3xl mx-auto">
              <ContextSection />
            </div>
          </section>
        </>
      )}

      {/* Pre-income state */}
      {income === 0 && (
        <div className="py-20 px-4 text-center">
          <p className="text-text-dim text-lg font-display italic">
            Enter your income to see which Presidio units you can afford.
          </p>
          <p className="text-text-dim/50 text-sm mt-2">
            SF median household income: ~$120,000
          </p>
        </div>
      )}

      {/* Spacer */}
      <div className="h-20" />
    </main>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-text-dim font-display text-xl">Loading...</div>
        </div>
      }
    >
      <Calculator />
    </Suspense>
  );
}
