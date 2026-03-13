# UI Design System

> This document defines the visual foundation, component specs, and design rules for ChinaTravelStatus.

**Version:** 1.5
**Date:** 2026-03-13
**Status:** Frozen

---

## 0. Design Direction

### Positioning

The UI sits between "government info sites" (trustworthy but hard to read) and "tool sites" (functional but cold). The result should be:

**Trustworthy, clear, lightweight, with a sense of travel — but not flashy.**

### Keywords

```
clear / calm / trustworthy / global / travel-ready
```

### What to Avoid

| Direction | Problem |
|-----------|---------|
| Travel blog style | Hero images + articles — low conversion, low info efficiency |
| SaaS dashboard style | Too corporate, doesn't feel like a product for tourists |
| Government bulletin style | Credible but ugly, not shareable |

### "Eastern feel" Execution Rule

Eastern/Chinese visual elements are **only** allowed in:

- Icon details
- Divider textures
- Subtle illustration line work

**Not** allowed in: primary colors, main layout, large background areas.

---

## 1. Color System

### 1.1 Primary — Indigo

| Token | Value | Usage |
|-------|-------|-------|
| `primary-600` | `#4F46E5` | Primary buttons, important links, active states |
| `primary-700` | `#4338CA` | Button hover |
| `primary-200` | `#C7D2FE` | Subtle hover borders, focus-adjacent emphasis |
| `primary-50` | `#EEF2FF` | Light backgrounds, selected states |
| `primary-900` | `#312E81` | Small-area emphasis, link hover, brand accents only. **Not** for headlines or body text. |

Why Indigo over Navy: differentiates from Booking.com / Skyscanner which own the navy space.

### 1.2 Accent — Jade / Teal

| Token | Value | Usage |
|-------|-------|-------|
| `accent-500` | `#14B8A6` | "Accessible / Ready" emphasis |
| `accent-50` | `#F0FDFA` | Ready-state card background |

### 1.3 Status Colors

Maps directly to business semantics across all panels.

| Token | Value | Semantic | Dot | Text Pattern |
|-------|-------|----------|-----|--------------|
| `status-green` | `#22C55E` | Easy / Ready | `🟢` | "Ready" / "Yes, ..." |
| `status-amber` | `#F59E0B` | Medium / Caution | `🟡` | "With conditions" / "Transit only" |
| `status-red` | `#EF4444` | Hard / Not available | `🔴` | "Visa required" / "Not available" |
| `status-gray` | `#9CA3AF` | Unknown / N/A | `⚪` | "Check details" |

**Rule:** Dot + color + one-line conclusion must always appear together. Never use color alone — ensures accessibility for colorblind users.

### 1.4 Neutral Colors

| Token | Value | Usage |
|-------|-------|-------|
| `bg-page` | `#F8FAFC` | Page background (soft gray-white, not pure white) |
| `bg-card` | `#FFFFFF` | Card background |
| `text-primary` | `#1E293B` | Primary text (slate-800) |
| `text-secondary` | `#64748B` | Secondary text (slate-500) |
| `border` | `#E2E8F0` | Card borders, dividers (slate-200) |

Rules:

- Default page text, links, badges, and helper text should use documented tokens from this system
- Do not introduce ad hoc Tailwind palette colors for text or status UI unless this document adds them first
- Status colors are reserved for traveler status semantics, not for arbitrary content categories

---

## 2. Typography

### 2.1 Font Family

```
font-family: 'Inter', system-ui, -apple-system, sans-serif;
```

Why Inter:

- Most widely used UI font globally — zero friction for international users
- Variable font weight (400–700) covers all levels
- Free via Google Fonts, fast loading

### 2.2 Type Scale

| Level | Mobile | Desktop | Weight | Usage |
|-------|--------|---------|--------|-------|
| **H1** | 24px / 1.3 | 32px / 1.2 | 700 | Page headline (one per page). Color: `text-primary`, not `primary-900`. |
| **H2** | 20px / 1.3 | 24px / 1.3 | 600 | Section title |
| **H3** | 16px / 1.4 | 18px / 1.4 | 600 | Card title |
| **Kicker** | 12px / 1.45 | 13px / 1.45 | 600 | Small section labels such as `Recent Updates`, `More Planning`, `Quick answer` |
| **Body** | 15px / 1.6 | 16px / 1.6 | 400 | Body text |
| **Caption** | 13px / 1.5 | 14px / 1.5 | 400 | Secondary info, sources, dates |
| **Badge** | 11px / 1.3 | 12px / 1.3 | 600 | Inline badges, pills, compact labels |
| **Verdict** | 18px / 1.4 | 20px / 1.4 | 600 | Quick Verdict (dedicated level) |

### 2.3 Typography Usage Rules

- Long paragraph copy, list items, primary explanatory text, and default table content use **Body**
- **Caption** is for supporting detail only: dates, sources, helper notes, last-verified lines, short qualifiers, and brief section-intro lines that support a heading without carrying core decision content
- Do not use **Caption** for the main explanatory copy inside detail pages
- **Kicker** is a compact supporting heading in sentence case; avoid uppercase tracking treatment by default
- **Badge** is for pills and compact labels only; do not use badge styling for full-line headings

---

## 3. Spacing & Layout

### 3.1 Base Unit: 4px

| Token | Value | Usage |
|-------|-------|-------|
| `space-1` | 4px | Minimum gap |
| `space-2` | 8px | Tight inner spacing |
| `space-3` | 12px | Intra-card element spacing |
| `space-4` | 16px | Card inner padding (mobile) |
| `space-5` | 20px | Card inner padding (desktop) |
| `space-6` | 24px | Section spacing |
| `space-8` | 32px | Large section spacing |

### 3.2 Layout Grid

| Property | Value | Rationale |
|----------|-------|-----------|
| Max content width | **768px** | Structured info cards, not complex dashboards. 768px gives enough room for two readiness cards side-by-side on desktop, collapses naturally to single-column on mobile. |
| Mobile side padding | 16px | |
| Desktop side padding | 24px | |
| Card grid gap | 16px | |

Why 768px instead of 1200px: the content is structured information cards, not a multi-column dashboard. 768px provides comfortable reading on desktop with enough room for two cards side-by-side, and collapses naturally to single-column on mobile without complex responsive breakpoints.

---

## 4. Card System

### 4.1 Base Card Spec

```
border-radius:  12px
border:         1px solid var(--border)     /* #E2E8F0 */
box-shadow:     0 1px 3px rgba(0,0,0,0.05)
background:     var(--bg-card)              /* #FFFFFF */
padding:        16px (mobile) / 20px (desktop)
```

| Property | Value | Rationale |
|----------|-------|-----------|
| `border-radius` | 12px | More friendly than 8px, more serious than 16px. Travel feel without being childish. |
| `box-shadow` | Ultra-light | Cards separated by borders, not heavy shadows |
| Hover (desktop) | Border → `primary-200`, shadow slightly deeper | Subtle interaction feedback |

### 4.2 Card Variants

#### Primary Card — Visa Summary

- Larger padding: 20px (mobile) / 24px (desktop)
- Verdict text uses the dedicated Verdict type level
- **Left status bar**: 4px wide, colored by entry difficulty
- **Status badge**: inline badge next to verdict text (e.g. `Easy`, `Transit only`, `Visa required`). Information recognition relies on text + badge + bar together, not the color bar alone.

```
┌──┬──────────────────────────────────────┐
│▊ │  ✅ Yes, visa-free (30 days) [Easy]  │  ← Green bar + badge
│▊ │  Use visa-free entry.                │
│▊ │  No visa needed.                     │
│▊ │  [View full guide →]                 │
└──┴──────────────────────────────────────┘
```

Status bar colors:

| Difficulty | Bar Color |
|------------|-----------|
| Easy | `status-green` | Badge text: "Easy" |
| Medium | `status-amber` | Badge text: "Transit only" |
| Hard | `status-red` | Badge text: "Visa required" |

#### Readiness Card — Payment / Internet / etc.

- Standard padding: 16px / 20px
- **Top status dot**: colored dot + card title on the same line

```
┌─────────────────────────────────┐
│  🟢 Payment                     │  ← Dot + title
│  Foreign cards work on Alipay   │  ← One-line conclusion
│  [Learn more →]                 │  ← CTA
└─────────────────────────────────┘
```

### 4.3 Card Content Rules

Every card follows strict information layering:

| Layer | Content | Visibility |
|-------|---------|------------|
| **Layer 1** | Conclusion (verdict / status) | Always visible |
| **Layer 2** | Key condition (one line) | Always visible |
| **Layer 3** | Expanded details | On click / detail page only |

**Do not** surface Layer 3 content in the homepage card. No comparison tables, no setup steps, no source citations in the card body.

### 4.4 Table Spec

Tables used inside cards (e.g. AllOptionsTable, ComparisonTable) follow these rules:

| Property | Value | Rationale |
|----------|-------|-----------|
| First column `padding-left` | 12px (`pl-3`) | Text must not touch the left edge of row background highlights |
| Last column `padding-right` | 12px (`pr-3`) | Symmetrical breathing room on the right edge |
| Inter-column `padding-right` | 16px (`pr-4`) | Standard gap between columns |
| Row `padding-y` | 12px (`py-3`) | Comfortable row height for touch targets |
| Highlighted row | `bg-primary-50 rounded-lg` | Soft highlight with rounded corners, not sharp rectangles |

### 4.5 Detail-Page Trust Verification Patterns

These patterns are for detail pages only. They provide optional trust metadata for selected high-value claims in `Visa`, `Payment`, `Internet`, `Transport`, `Flights`, and `Hotels`.

Default compact pattern:
```
Source and verification
Sources: Trip.com help center, railway operator notice
Last verified: 2026-03-13
Scope: [Platform rule]
```

Expanded boxed pattern:
```
┌─────────────────────────────────┐
│ Source and verification         │  ← Kicker or compact H3
│ Sources:                        │  ← Caption label
│ - Trip.com help center          │  ← 1..n source rows
│ - Railway operator notice       │
│ Last verified: 2026-03-13       │  ← Caption
│ Scope: [Platform rule]          │  ← Neutral badge + caption text
│ Covers: foreign-passport booking│  ← Optional caption
└─────────────────────────────────┘
```

| Property | Spec |
|----------|------|
| Placement | Inside the relevant section card, directly below or adjacent to the claim it supports |
| Container | Compact inset or inline row by default. Use a boxed sub-card only when a single claim or a tight claim group needs stronger separation |
| Title | `Kicker` or compact `H3`, sentence case. Recommended label: `Source and verification` |
| Metadata rows | `Caption` size, `text-secondary` labels with readable primary-value contrast |
| Sources row | Supports `1..n` sources; render as stacked rows or a compact list when there is more than one source |
| Scope label | Neutral badge or inline label; do not use success/warning status colors for trust-scope categories |
| Density | Compact by default; should read as supporting evidence, not as the primary conclusion |

Rules:
- Current MVP pages use trust blocks selectively rather than exhaustively. Do not add them under every row or recommendation by default.
- When a trust block is shown, always show the actual `Sources`, `Last verified`, and `Scope`; never compress them into a generic `Verified` badge
- If a section combines multiple claim types, split trust metadata by claim or use multiple rows so the mapping stays explicit
- Claim-level mapping does not mean every claim needs its own bordered card. Repeated platform rows, comparison rows, or stacked recommendations may stay as plain body content when the page already reads clearly without extra trust chrome.
- Use the boxed pattern only for a section-level primary claim, a live-quote widget, or a small group of tightly related claims where extra separation improves readability
- `official_policy`, `platform_rule`, and `maintained_practical_guidance` are the only allowed `verificationScope` values; display them as `Official policy`, `Platform rule`, and `Maintained practical guidance`
- If a claim has multiple sources, do not collapse them into a single generic source label; render each source distinctly
- `url-backed` sources render as clickable links and must go to the claim-relevant page, notice, help article, route page, product page, or endpoint
- `record-backed` sources render as plain text or an explicit internal-record reference; do not style them as external links and do not assign homepage or root-directory placeholders
- `Official policy`, `Platform rule`, and `Maintained practical guidance` are evidence categories, not traveler status signals; style them neutrally
- For `Maintained practical guidance`, the surrounding copy should make clear that the claim is manually maintained and not an official guarantee
- Live quote widgets such as exchange-rate quotes use a lighter metadata pattern: `Sources + Updated at`. Do not force them into the maintained-claim trust block unless the widget also makes a maintained claim.
- Homepage cards and first-screen modules must not render the full trust-verification block

---

## 5. Status Indicator System

This is the core differentiator from competitors. Must be unified across all panels.

### 5.1 Status Levels

| Status | Color | Dot | Text Pattern | Use Case |
|--------|-------|-----|-------------|----------|
| Ready / Easy | `status-green` | 🟢 | "Ready" / "Yes, ..." | Visa-free, payment ready, internet ready |
| Conditional / Medium | `status-amber` | 🟡 | "With conditions" / "Transit only" | Transit visa-free, partial support |
| Not ready / Hard | `status-red` | 🔴 | "Visa required" / "Not available" | Visa required, service unavailable |
| Unknown | `status-gray` | ⚪ | "Check details" | Data not yet verified |

### 5.2 Rules

1. **Status signal is mandatory**: Always pair the status color with visible status text or conclusion
2. **Never color alone**: Dot, bar, or tinted surface must not be the only semantic signal
3. **Background tint is optional**: Use it for callouts or compact badges when it improves scanability, but do not require every status pattern to tint the full card
4. **Consistent mapping**: Same color = same traveler-facing semantic meaning across all panels
5. **No mixing**: One card = one dominant status level unless the component is explicitly comparative
6. **Category vs status separation**: Content categories such as `Visa`, `Payment`, or `Internet` should use neutral or primary badge treatments unless they are also expressing status

---

## 6. Interactive Elements

### 6.1 Buttons

| Element | Spec |
|---------|------|
| **Primary Button** | bg: `primary-600`, text: white, border-radius: 8px, padding: 12px 20px |
| **Primary Hover** | bg: `primary-700` |

### 6.2 Links

| Element | Spec |
|---------|------|
| **Text Link** | color: `primary-600`, underline on hover |
| **Card CTA** | Text link style: "View full guide →" — not a button |

### 6.3 Country Selector

- **Searchable combobox** (not native `<select>`) on both desktop and mobile
- Display format: `🇺🇸 United States`
- Supports emoji + country name + keyboard search
- Auto-detected country shown by default with `[Change]` action
- If geo detection is unavailable or unsupported, show a neutral choose-country state; do not default to another country
- Optional helper text may sit adjacent to the selector, but the selector control itself remains a single-row country picker

### 6.4 Transitions

| Property | Value | Rule |
|----------|-------|------|
| Duration | 150ms | All hover/focus transitions |
| Easing | ease | Standard |
| Scope | Hover and focus only | No page-load animations, no scroll-triggered effects |

### 6.5 Platform Shell

The shared site header and footer are product shell, not content destinations. They should support wayfinding and trust without becoming the visual focus.

#### Header

| Property | Spec |
|----------|------|
| Background | `bg-page` or `bg-card` with subtle separation only |
| Divider | 1px `border` bottom line |
| Brand title | Slightly stronger than nav links; roughly 1 step above body text |
| Brand support line | 12px / `text-secondary`, one short line only, optional |
| Nav links | Body-sized text-link treatment; small responsive adjustments are allowed when readability and balance improve |
| Active state | Color + underline/border cue, not large filled pills |

Rules:
- Keep header visually quieter than page H1
- Avoid oversized badges, chips, or CTA-like nav items
- No sticky behavior by default
- No heavy shadow, no promotional gradient, no marketing copy
- Prioritize traveler tasks in primary nav before support/archive destinations
- First shell iteration targets 5 primary links in the header
- If supporting copy competes with navigation clarity, drop the copy first
- On mobile, primary nav may use a single horizontal scroll row if that creates a cleaner, more intentional layout than wrapped links
- Keep brand and navigation aligned cleanly within the content frame; exact alignment may change by breakpoint when it improves balance and scanability
- Keep the mobile nav as a light text-link row; avoid pill bars, tab-rail containers, or other button-like wrappers
- Keep nav link type readable and balanced across breakpoints; spacing and overflow behavior should do most of the responsive work, and small type adjustments are acceptable when they clearly improve the result

#### Footer

| Property | Spec |
|----------|------|
| Background | `bg-card` |
| Divider | 1px `border` top line |
| Section label | 11px uppercase label is allowed for trust grouping |
| About copy | One short paragraph maximum |
| Disclaimer | 12px–13px, `text-secondary` |
| Copyright | 12px–13px, concise legal line |

Rules:
- Footer should prioritize trust/support information over navigation density
- Include disclaimer text in the first footer iteration
- Avoid repeating the full primary navigation set
- A simple trust-group label such as `Trust & Support` is acceptable
- Footer copy should feel calm and factual, not legalistic or promotional
- Footer should resolve into two visual levels: upper content block and lower legal row
- The upper footer block should rely on spacing and alignment first; avoid adding a card-like wrapper or tinted panel unless the structure is otherwise unclear
- Trust links may wrap on mobile but should feel grouped rather than scattered
- Prefer short copyright text; if a one-line legal row does not fit, allow clean stacking on mobile instead of shrinking type

#### Recommended Shell / Supporting Copy

- Recommended short shell/supporting copy: `Structured, regularly maintained travel status for foreign visitors to China.`

---

## 7. Homepage First-Screen Skeleton

> Frozen structure. Do not modify without re-evaluation.

### 7.1 Four Blocks

```
┌─────────────────────────────────┐
│  1. Headline                    │  "Your guide to visiting
│                                 │   China, right now."
├─────────────────────────────────┤
│  2. Country Detector            │  🇺🇸 United States  [Change]
├─────────────────────────────────┤
│  3. Visa Summary Card           │  Verdict (conclusion)
│  ┌──┬────────────────────────┐  │  + Status badge
│  │▊ │ ✅ Visa-free (30d)     │  │  + Best Entry Method (action)
│  │▊ │ [Easy]                 │  │  + CTA: View full guide
│  │▊ │ Use visa-free entry.   │  │
│  │▊ │ No visa needed.        │  │
│  │▊ │ [View full guide →]    │  │
│  └──┴────────────────────────┘  │
├────────────────┬────────────────┤
│  4a. Payment   │  4b. Internet  │  2 Readiness Cards
│  🟢 Ready      │  🟢 Ready      │  Conclusion + status + CTA
│  Alipay OK     │  eSIM rec'd    │
└────────────────┴────────────────┘
```

### 7.2 Skeleton Rules

1. **Visa Summary Card info order**: Verdict → Difficulty → Best Method → One key condition → CTA. Do not include sources, last verified, or alternatives in the homepage card.
2. **Readiness Cards content limit**: One conclusion + one key tip only. No comparison tables or setup steps.
3. **Mobile layout**: All blocks stack vertically. Payment and Internet cards stay side by side by default, and only stack to single column on very narrow screens or when content cannot fit cleanly.
4. **First-screen height**: Target one mobile viewport for typical content; slight overflow is acceptable for longer country-specific content if that preserves correctness and hierarchy.
5. **Phase 1 only**: Only show completed modules. No "Coming soon" placeholders.

---

## 8. Summary

| # | Component | Key Spec |
|---|-----------|----------|
| 1 | **Colors** | Indigo primary + Jade accent + 4-level status + soft gray-white bg |
| 2 | **Typography** | Inter, 6-level type scale, mobile/desktop dual sizing |
| 3 | **Spacing** | 4px base unit, 768px max width |
| 4 | **Cards** | 12px radius, ultra-light shadow, 2 variants (Primary + Readiness) |
| 5 | **Status System** | Dot + color + text triple signal, colorblind-friendly |
| 6 | **Interaction** | Minimal animation, CTA as text links not buttons |
| 7 | **First-Screen** | 4 blocks: Headline → Detector → Visa Summary → 2 Readiness Cards |
