# Presidio Affordability Calculator — Spec v1

## Concept
A single-page web tool that answers: **"How long until the Presidio prices you out?"**

You enter your income, pick a rent, and the calculator shows a timeline of how annual Presidio rent hikes erode affordability — year by year, with clear visual milestones when you cross from "comfortable" to "cost-burdened" to "severely cost-burdened."

The emotional hook: people think they can afford their rent today. This shows them when they can't.

## Why It Works
The Presidio is **exempt from San Francisco rent control** (federal land, governed by the Presidio Trust). While SF caps increases at ~1.4%/year, the Presidio averages **5-5.5%** and has gone as high as **10%** on some units. There's no protection — leases renew annually, take-it-or-leave-it.

This tool makes that invisible math visible.

## Core Flow

### Step 1: Enter Your Income
- **Hero input** at the top of the page — the first thing you interact with
- **Annual gross income** (with monthly toggle)
- **Default:** $120,000 (approximate SF median household income)
- Big, clean, centered. Feels like a search bar.

### Step 2: Three-Column Listings Sort
Once income is entered, real Presidio listings appear sorted into **three columns** by affordability tier:

| ✅ Affordable | ⚠️ Stretched | 🔴 Unaffordable |
|---|---|---|
| ≤30% of income | 30-50% of income | >50% of income |
| *Units you can actually afford* | *Cost-burdened zone* | *Severely cost-burdened* |

Each listing card shows: unit type, bedrooms, neighborhood area, monthly rent, and the % of income it represents.

**The empty columns are the story.** At $120k, the "Affordable" column will be thin or empty. At $80k, it might all be red. That's the first gut punch — before you even click anything.

### Step 3: Pick a Unit → Timeline Drops
Tapping a listing reveals a **year-by-year affordability projection:**

| Year | Monthly Rent | % of Income | Status |
|------|-------------|-------------|--------|
| 2026 | $3,500 | 35.0% | ⚠️ Stretched |
| 2027 | $3,693 | 36.9% | ⚠️ Stretched |
| ... | ... | ... | ... |
| 2034 | $5,398 | 54.0% | 🔴 Unaffordable |

With a big hero callout:
> **"This unit becomes unaffordable in 8 years."**

And the sub-milestones:
> "Already cost-burdened today. Crosses 40% by 2029. Severely cost-burdened by 2034."

### Affordability Tiers (HUD Standard)
These are the official U.S. Department of Housing and Urban Development definitions:
- **✅ Affordable** — ≤30% of gross income
- **⚠️ Cost-burdened** — 30-50% of gross income ("may have difficulty affording necessities such as food, clothing, transportation, and medical care")
- **🔴 Severely cost-burdened** — >50% of gross income (crisis territory)

Source: [HUD](https://www.huduser.gov/portal/pdredge/pdr_edge_featd_article_092214.html)

### Custom Rent Option
If you already live in the Presidio (or want to test a specific number), there's a "Enter custom rent" option alongside the listings. Same timeline output.

## Assumptions Panel (Adjustable)

### Rent Increase Rate
- **Default:** 5.5% annually
- **Slider/options:** 3%, 4%, 5%, 5.5%, 6%, 8%, 10%
- **Context label:** "The Presidio averaged 5% growth in FY2025. Some units saw 10% hikes in 2026."

### Income Growth
- **Default:** 0% (conservative — shows worst case)
- **Option to add:** 2%, 3%, 5% annual income growth
- **Why:** Some people will want to argue "but my salary goes up too!" Let them see it still doesn't keep pace.

### Affordability Threshold
- **Default thresholds:** 30% (affordable) / 50% (severe) — HUD standard
- **Advanced toggle:** Let users adjust the "comfortable" line (25%, 30%, 35%) and "crisis" line (40%, 45%, 50%)
- **Reasoning:** Some people's personal "I need to move" number is 40%, not 50%. Let them set it.

## Visual Design

### The Timeline Visualization
A **horizontal or vertical bar/timeline** that shows the progression:
- Green zone → Yellow zone → Red zone
- Clear markers for when you cross each threshold
- Current year highlighted
- Maybe an animated "march" effect as the red zone approaches

### The Hero Number
Big, bold, center of page:
> **"7 years"**
> *until your Presidio rent becomes unaffordable*

Below it: the sub-numbers:
> Already cost-burdened today. Severely cost-burdened by 2033.

### Mobile-First
Most people will share this on social media → it needs to look great on phones.

## Listings Data

### Approach: Static Snapshot (v1)
Curate ~15-20 representative Presidio listings across unit types and price points. Include:
- Unit type (Studio, 1BR, 2BR, 3BR, 4BR)
- Monthly rent
- Neighborhood area (Baker Beach, Portola, East Washington, Letterman, etc.)
- Brief description

Show "Last updated: April 2026" so people know it's a snapshot.

### Future: Live API (v2)
If the tool gets traction, scrape presidio-residences.com (RentCafe-powered, structured data) or use Apartments.com/Zillow APIs.

## Extension 2: Shareable Results

- **URL params encode inputs:** `?income=120000&rent=3500&increase=5.5`
- **Share button** generates a social card or OG image:
  > "I have 7 years until the Presidio prices me out. How about you?"
- Open Graph / Twitter Card meta tags for link previews

## Extension 3: Context & Storytelling

A small section below the calculator with:
- **"Why can the Presidio do this?"** — Federal land, no rent control, annual leases
- **"How does this compare?"** — SF rent control cap (1.4%) vs Presidio (5-10%)
- **Link to SF Chronicle article** about the Jan 2026 hikes
- **HUD definition citations** for credibility

## Tech Stack

### Recommendation: Static site (Next.js or plain React)
- **No backend needed** for v1 (all math is client-side)
- Host on **Vercel** (free tier, instant deploys)
- Domain: something like `presidio-calculator.vercel.app` or grab a custom domain

### Why not Bōl?
Could work for Bōl too if we want to use that publishing flow. But Vercel is simpler for a standalone tool and gives us custom domain + OG image generation easily.

### Key Libraries
- React (or even vanilla JS — this is simple enough)
- Chart.js or Recharts for the timeline visualization
- Tailwind for styling
- Maybe Framer Motion for the animated timeline

## Content / Copy

### Page Title
Options:
- "Presidio Affordability Calculator"
- "How Long Can You Afford the Presidio?"
- "The Presidio Rent Clock" ← my favorite

### Tagline
> "The Presidio Trust raises rent 5-10% every year. No rent control. No protection. How long until it prices you out?"

### CTA
> "Enter your income to find out."

## Scope

### MVP (v1) — Ship This
- [ ] Income input (hero, top of page, annual/monthly toggle)
- [ ] Three-column listings sort (Affordable / Stretched / Unaffordable)
- [ ] Static curated Presidio listings (~15-20 units)
- [ ] Tap a listing → year-by-year projection with hero countdown number
- [ ] Custom rent input option
- [ ] Visual timeline (green → yellow → red)
- [ ] Adjustable assumptions (rent increase %, income growth %)
- [ ] HUD tier definitions with citations
- [ ] Context section (why the Presidio is different / no rent control)
- [ ] Mobile-first responsive design
- [ ] Shareable URL params

### v2 — If It Gets Traction
- [ ] Live listings from presidio-residences.com
- [ ] OG image generation for social sharing
- [ ] "Compare to rent-controlled SF" toggle (1.4% vs 5.5%)
- [ ] Income percentile context ("You earn more than X% of SF households")
- [ ] Neighborhood map of the Presidio with unit locations

## Current Presidio Data (for seeding)

### Rent Ranges (as of April 2026)
| Type | Low | Mid | High |
|------|-----|-----|------|
| Studio | $2,800 | $3,200 | $3,500 |
| 1BR | $3,540 | $4,000 | $4,500 |
| 2BR | $4,500 | $4,761 | $5,500 |
| 3BR | $5,500 | $6,500 | $8,000 |
| 4BR+ | $7,000 | $10,000 | $14,000+ |

### Annual Increase History
- FY2025 average: 5% (Presidio Trust PAR report)
- Jan 2026: 5-10% reported (SF Chronicle)
- Default assumption: 5.5%

### SF Context
- SF rent control cap (2025): ~1.4%
- SF median household income: ~$120,000
- Presidio units: 1,400 | Occupancy: 97% | Residents: ~3,100
