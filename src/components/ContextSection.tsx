"use client";

import { LAST_UPDATED } from "../data/listings";

export default function ContextSection() {
  return (
    <section className="mt-20 pt-12 border-t border-border">
      {/* Why can the Presidio do this? */}
      <div className="max-w-2xl mx-auto">
        <h2 className="font-display font-bold text-2xl md:text-3xl text-text mb-6">
          Why can the Presidio do this?
        </h2>

        <div className="space-y-6 text-text-muted text-[15px] leading-relaxed">
          <p>
            The Presidio is{" "}
            <strong className="text-text">federal land</strong>, managed by the{" "}
            <strong className="text-text">Presidio Trust</strong> — a federal
            agency created by Congress in 1996. Because it sits outside San
            Francisco&apos;s jurisdiction, Presidio housing is{" "}
            <strong className="text-text">
              exempt from San Francisco rent control
            </strong>
            .
          </p>

          <p>
            While SF caps annual rent increases at roughly{" "}
            <strong className="text-accent">1.4%</strong> (tied to CPI), the
            Presidio Trust sets rents to &ldquo;market rate&rdquo; with{" "}
            <strong className="text-text">no cap on annual increases</strong>.
            Leases renew annually. There&apos;s no negotiation — it&apos;s
            take-it-or-leave-it.
          </p>

          <p>
            In practice, this means Presidio rents have increased{" "}
            <strong className="text-accent">5-10% per year</strong> in recent
            years, roughly 4-7× faster than rent-controlled units across the
            city.
          </p>

          <div className="bg-surface border border-border rounded-lg p-4 mt-6">
            <h4 className="text-sm font-semibold text-text mb-3 uppercase tracking-wider">
              The numbers
            </h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-text-dim text-xs">Presidio annual increase</div>
                <div className="text-red font-mono text-lg font-semibold">
                  5–10%
                </div>
              </div>
              <div>
                <div className="text-text-dim text-xs">
                  SF rent control cap (2025)
                </div>
                <div className="text-green font-mono text-lg font-semibold">
                  ~1.4%
                </div>
              </div>
              <div>
                <div className="text-text-dim text-xs">
                  Presidio residential units
                </div>
                <div className="text-text font-mono text-lg font-semibold">
                  1,400
                </div>
              </div>
              <div>
                <div className="text-text-dim text-xs">Current occupancy</div>
                <div className="text-text font-mono text-lg font-semibold">
                  97%
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* HUD Definitions */}
        <div className="mt-12">
          <h3 className="font-display font-semibold text-xl text-text mb-4">
            What &ldquo;affordable&rdquo; actually means
          </h3>
          <p className="text-text-muted text-[15px] leading-relaxed mb-4">
            The U.S. Department of Housing and Urban Development (HUD) defines
            housing affordability using these thresholds:
          </p>

          <div className="space-y-3">
            <div className="flex items-start gap-3 bg-green-bg border border-green-border rounded-lg p-3">
              <span className="text-lg">✅</span>
              <div>
                <div className="text-sm font-semibold text-green">
                  Affordable — ≤30% of gross income
                </div>
                <p className="text-xs text-text-dim mt-1">
                  The standard benchmark. Housing costs should not exceed 30% of
                  household income.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-yellow-bg border border-yellow-border rounded-lg p-3">
              <span className="text-lg">⚠️</span>
              <div>
                <div className="text-sm font-semibold text-yellow">
                  Cost-Burdened — 30-50% of gross income
                </div>
                <p className="text-xs text-text-dim mt-1">
                  &ldquo;May have difficulty affording necessities such as food,
                  clothing, transportation, and medical care.&rdquo;
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-red-bg border border-red-border rounded-lg p-3">
              <span className="text-lg">🔴</span>
              <div>
                <div className="text-sm font-semibold text-red">
                  Severely Cost-Burdened — &gt;50% of gross income
                </div>
                <p className="text-xs text-text-dim mt-1">
                  Crisis territory. More than half of income goes to housing.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sources */}
        <div className="mt-12 pt-6 border-t border-border/50">
          <h4 className="text-xs uppercase tracking-wider text-text-dim mb-3 font-medium">
            Sources & Further Reading
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href="https://www.huduser.gov/portal/pdredge/pdr_edge_featd_article_092214.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent/80 transition-colors underline underline-offset-2"
              >
                HUD — Defining Housing Affordability
              </a>
            </li>
            <li>
              <a
                href="https://www.sfchronicle.com/sf/article/presidio-rent-increase-20183372.php"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent/80 transition-colors underline underline-offset-2"
              >
                SF Chronicle — Presidio Rent Increases (Jan 2026)
              </a>
            </li>
            <li>
              <a
                href="https://www.presidio.gov/presidio-trust"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent/80 transition-colors underline underline-offset-2"
              >
                Presidio Trust — About
              </a>
            </li>
          </ul>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-6 border-t border-border/50 text-center">
          <p className="text-xs text-text-dim">
            Listing data last updated: {LAST_UPDATED}. Rents are representative
            snapshots and may not reflect current availability.
          </p>
          <p className="text-xs text-text-dim mt-2">
            This calculator is for informational purposes. It is not financial
            advice.
          </p>
        </div>
      </div>
    </section>
  );
}
