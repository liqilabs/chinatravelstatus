# UI Optimization Plan v1

> Internal follow-up plan for improving visual quality without breaking the frozen product structure.
>
> Doc role: archived planning note. Historical context only; do not use this file for new implementation.

**Date:** 2026-03-11  
**Status:** Draft  
**Scope:** UI refinement only. No product-scope expansion.

---

## 1. Original Goal

This plan aimed to improve the visual quality of ChinaTravelStatus while preserving the current product constraints:

- keep the homepage first-screen structure frozen
- keep visa summary as the primary card
- keep the product calm, trustworthy, structured, and mobile-first
- avoid turning the site into a marketing page, blog, or generic design showcase

This plan existed to raise visual quality and consistency, not to redesign the product.

Priority note:

- This is a limited UI polish plan running in parallel with current implementation work.
- It does **not** replace the higher-priority data completeness, source coverage, and Phase 2 execution work tracked in `tasks/todo.md`.

---

## 2. Historical Reference Baseline

At the time, this plan treated these as the active UI reference set:

1. `docs/ui-design-system.md`
2. `docs/wireframe-homepage.md`
3. `/design-system` page in the app

Interpretation:

- `docs/ui-design-system.md` defines rules and token boundaries
- `docs/wireframe-homepage.md` defines homepage hierarchy and first-screen limits
- `/design-system` is the implementation reference for canonical patterns already accepted in code

Source-of-truth order:

1. `AGENTS.md`
2. frozen source-of-truth docs
3. `/design-system` implementation reference

Historical rule:

- If `/design-system` differs from `docs/ui-design-system.md` or `docs/wireframe-homepage.md`, the docs win
- New pages were expected to reference the canonical patterns on `/design-system`, not invent local typography, card spacing, or status treatments

---

## 3. Historical Diagnosis

At the time, the UI was directionally correct but still had three quality gaps:

### 3.1 Too Correct, Not Sharp Enough

Typography and colors are more consistent than before, but some surfaces now feel slightly flat or over-normalized.

Symptoms:

- section rhythm can feel repetitive
- some pages are structurally correct but visually conservative
- dense information pages still need stronger hierarchy through spacing and grouping, not louder color

### 3.2 Canonical Patterns Need Stronger Enforcement

The project then had a design reference page, but production pages still needed to converge on it more strictly.

Symptoms:

- new sections can still drift into local layout decisions
- some content pages use the right tokens but not always the strongest composition

### 3.3 Preview vs Product Needs Clear Separation

The design reference page was intended to guide implementation, not become an ornamental showcase.

Rule:

- keep `/design-system` as a practical reference page for real patterns
- avoid preview-only experiments that AI or future contributors might copy into production

---

## 4. Historical Optimization Principles

This archived plan proposed the following principles:

1. Prefer stronger hierarchy over more decoration.
2. Prefer spacing, rhythm, and grouping over extra colors.
3. Prefer shared component refinement over page-by-page patching.
4. Prefer real product fragments over abstract visual demos.
5. Preserve calm trustworthiness; do not push toward flashy “travel site” styling.

---

## 5. Workstreams

### Workstream A: Canonical Pattern Tightening

Objective:

- Make `/design-system` the stable implementation reference for future page generation

Tasks:

- keep typography, color tokens, spacing, interactive elements, homepage first-screen pattern, and core content patterns current
- when a production component changes materially, update the reference page in the same pass
- remove any preview-only block that is not safe to reuse

Decision rule:

- If a needed new pattern is not yet represented on `/design-system`, define it there first and only then roll it out to production pages
- If the new pattern would change a frozen requirement, update the frozen doc first instead of letting `/design-system` lead the decision

Acceptance criteria:

- a new detail page can be assembled using only patterns already visible on `/design-system`
- no new page should need ad hoc typography or status styling

### Workstream B: Homepage Polish

Objective:

- Make the homepage feel more intentional without changing frozen structure

Tasks:

- refine spacing rhythm between headline, detector, visa card, and readiness cards
- refine copy density so the first screen reads as a dashboard, not a content stack
- tighten the visual relationship between the visa summary card and the two readiness cards

Hard guardrails:

- Keep the homepage first-screen structure frozen: headline, country detector, visa summary card, payment card, internet card
- Keep the detector control as a single-row 48px selector
- Keep the mobile target at `375 × 667px` with the existing first-screen budget rules from `docs/wireframe-homepage.md`
- Do not move Layer 3 detail into the homepage cards
- Keep payment and internet cards side by side by default except on very narrow screens
- Keep the visa summary card visually dominant over the readiness cards

No-regression checks:

- Detector row remains single-line at the target mobile width
- Visa summary card still reads as the primary card within the first screen
- Readiness cards do not collapse into long stacked content blocks at normal mobile width

Acceptance criteria:

- first-screen hierarchy remains intact at `375 × 667px` and `768px`
- detector height remains 48px and single-row in the canonical mobile state
- visa summary card remains the dominant card in the first screen
- readiness cards remain compact verdict cards, not guide excerpts

### Workstream C: Detail Page Composition

Objective:

- Make content-heavy pages feel more deliberate and less repetitive

Tasks:

- define the canonical intro callout pattern on `/design-system` before standardizing production pages
- improve section rhythm using spacing and grouping, not extra visual chrome
- standardize intro callouts across payment, internet, flights, hotels, transport, and updates
- review table, list, and FAQ sections for visual repetition and weak emphasis

Pattern rule:

- Intro callouts must be defined as one canonical pattern before they are propagated across detail pages
- Intro callouts must stay informational and concise; they are not mini dashboards, trust blocks, or warning banners unless the content actually requires that semantic role

Acceptance criteria:

- all detail-page intro callouts use the same canonical structure and token set
- long pages remain scannable on mobile without introducing new color semantics
- section intros, notes, and FAQs reuse existing patterns instead of introducing one-off callouts

### Workstream D: Brand Asset Usage

Objective:

- Keep branded UI recognizable without making brand assets visually dominant

Tasks:

- use compact brand icons as the default for dense product UI
- use fuller brand logos only when recognition materially improves the result
- keep fallback behavior robust so missing brand assets do not break layout

Boundaries:

- Allowed surfaces: dense cards, comparison tables, status grids, and compact provider rows
- Default size range: 16px to 24px depending on density
- Do not let brand assets compete with visa verdicts or other status indicators in the same row
- Fallback behavior must preserve spacing and layout even when the remote asset fails
- Do not add decorative logo walls or brand-showcase sections to production pages

Acceptance criteria:

- brand icons align cleanly with text in cards, lists, and tables
- missing assets fail gracefully without collapsing layout
- brand assets never overpower status or core travel information

---

## 6. Explicit Non-Goals

Do not include these in this iteration:

- dark mode
- homepage structure changes
- shell redesign
- marketing-style hero treatments
- decorative illustration systems
- speculative component-library expansion beyond real product needs

---

## 7. Review Workflow

For each UI refinement pass:

1. Start from `/design-system`
2. Confirm the target change is a canonical pattern, not a one-off patch
3. Apply the smallest shared change possible
4. Check affected production pages
5. Update `/design-system` if the canonical pattern changed

Verification baseline:

- `npm run lint`
- `npm run build`
- viewport check at `375 × 667px`
- viewport check at `768px` width
- `/design-system` canonical pattern check against affected production pages
- manual review checklist for homepage first-screen and detail-page intro sections

Manual review checklist:

1. Does the result still match frozen homepage hierarchy and detail-page scope?
2. Does the result reuse an existing canonical pattern instead of inventing a new one?
3. At `375 × 667px`, is the first-screen still readable and properly prioritized?
4. At `768px`, does spacing improve scanability without becoming sparse?
5. Did the change improve composition without introducing a new token, color semantic, or page-specific styling rule?

---

## 8. Immediate Next Pass

Recommended next UI pass:

1. refine homepage first-screen spacing and card relationship
2. standardize the intro callout pattern across detail pages
3. reduce repetitive section cadence on long content pages

This should be done without adding new product features or new top-level routes.
