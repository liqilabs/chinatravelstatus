# Homepage Wireframe

> Detailed layout specification for the homepage first screen, based on the frozen skeleton and design system.

**Version:** 1.3
**Date:** 2026-03-11
**Status:** Frozen
**Dependencies:** `ui-design-system.md` v1.3 (Frozen)

---

## 1. Overview

This wireframe covers the homepage first screen only — the 4 blocks that should ideally fit within one mobile viewport.

**Design target:** All 4 blocks within a typical mobile viewport without scrolling. Slight overflow is acceptable for longer country-specific content. Do not sacrifice information correctness for the sake of fitting one screen.

Two layouts:

- **Mobile**: 375px width (iPhone SE/standard), single column
- **Desktop**: 768px max-width, centered

---

## 2. Mobile Layout (375px)

Viewport target: **667px height** (iPhone SE). Design goal: all 4 blocks fit without scrolling for typical content. Slight overflow is acceptable for longer country-specific text.

```
┌─────────────────────────────────────┐
│           16px side padding          │
│                                     │
│  ┌─────────────────────────────┐    │
│  │  BLOCK 1: Headline          │    │  h: ~64px
│  │                             │    │
│  │  "Your guide to visiting    │    │  24px / 700 / text-primary
│  │   China, right now."        │    │  2 lines max
│  └─────────────────────────────┘    │
│          ↕ 16px gap                  │
│  ┌─────────────────────────────┐    │
│  │  BLOCK 2: Country Detector  │    │  h: ~48px
│  │                             │    │
│  │  🇺🇸 United States  [Change]│    │  combobox, 15px body
│  └─────────────────────────────┘    │
│          ↕ 16px gap                  │
│  ┌──┬──────────────────────────┐    │
│  │  │ BLOCK 3: Visa Summary    │    │  h: ~180px
│  │  │                          │    │
│  │▊ │ ✅ Yes, visa-free (30d)  │    │  18px / 600 (Verdict)
│  │▊ │ ┌──────┐                 │    │
│  │▊ │ │ Easy │                 │    │  Badge: status-green bg
│  │▊ │ └──────┘                 │    │  13px / 600 / white text
│  │▊ │                          │    │
│  │▊ │ Best entry method        │    │  13px / 400 / text-secondary
│  │▊ │ Use 30-day visa-free     │    │  15px / 400 / text-primary
│  │▊ │ entry. No visa needed.   │    │
│  │▊ │                          │    │
│  │▊ │ Valid until Dec 31, 2026 │    │  13px / 400 / text-secondary
│  │▊ │                          │    │
│  │▊ │ View full guide →        │    │  15px / primary-600
│  └──┴──────────────────────────┘    │
│          ↕ 16px gap                  │
│  ┌──────────────┬──────────────┐    │
│  │ BLOCK 4a     │ BLOCK 4b     │    │  h: ~100px
│  │              │              │    │
│  │ 🟢 Payment   │ 🟢 Internet  │    │  16px / 600 (H3)
│  │              │              │    │
│  │ Foreign cards│ eSIM keeps   │    │  13px / 400 / text-secondary
│  │ work on      │ your apps    │    │  2 lines max
│  │ Alipay       │ working      │    │
│  │              │              │    │
│  │ Learn more → │ Learn more → │    │  13px / primary-600
│  └──────────────┴──────────────┘    │
│                                     │
└─────────────────────────────────────┘
```

### Mobile Measurements

| Element | Spec |
|---------|------|
| **Viewport** | 375 × 667px |
| **Side padding** | 16px each side → content width = 343px |
| **Block 1 — Headline** | height: ~64px (2 lines × 24px + line-height padding) |
| **Block 2 — Detector** | height: 48px (single-line combobox with padding) |
| **Block 3 — Visa Summary** | padding: 20px, left bar: 4px wide. Inner content stacked vertically. |
| **Block 4 — Readiness Cards** | 2 cards side by side. Each card width: (343 - 16px gap) / 2 = **163.5px**. Padding: 16px. |
| **Gaps between blocks** | 16px (`space-4`) |
| **Total estimated height** | 64 + 16 + 48 + 16 + 180 + 16 + 100 = **~440px** (well within 667px) |

### Mobile Height Budget

```
Available:  667px viewport
Used:       ~440px content + ~40px top safe area
Remaining:  ~187px buffer
```

Buffer is intentional — gives breathing room and avoids cramming. Content should not be pushed to fill the viewport.

---

## 3. Desktop Layout (768px max-width)

```
┌───────────────────────────────────────────────────────────┐
│                     24px side padding                      │
│                                                           │
│  ┌───────────────────────────────────────────────────┐    │
│  │  BLOCK 1: Headline                                │    │
│  │                                                   │    │
│  │  "Your guide to visiting China, right now."       │    │  32px / 700 / text-primary
│  │                                                   │    │  1 line on desktop
│  └───────────────────────────────────────────────────┘    │
│              ↕ 24px gap                                    │
│  ┌───────────────────────────────────────────────────┐    │
│  │  BLOCK 2: Country Detector                        │    │
│  │                                                   │    │
│  │  🇺🇸 United States             [Change country ▾] │    │  combobox, 16px body
│  │                                                   │    │  left-aligned name,
│  └───────────────────────────────────────────────────┘    │  right-aligned trigger
│              ↕ 24px gap                                    │
│  ┌──┬────────────────────────────────────────────────┐    │
│  │  │  BLOCK 3: Visa Summary                         │    │
│  │  │                                                │    │
│  │▊ │  ✅ Yes, visa-free (30 days)  ┌──────┐        │    │  20px Verdict + badge
│  │▊ │                               │ Easy │        │    │  inline on same line
│  │▊ │                               └──────┘        │    │
│  │▊ │                                                │    │
│  │▊ │  Best entry method                             │    │  14px / text-secondary
│  │▊ │  Use 30-day visa-free entry. No visa needed.   │    │  16px / text-primary
│  │▊ │                                                │    │
│  │▊ │  Valid until December 31, 2026                  │    │  14px / text-secondary
│  │▊ │                                                │    │
│  │▊ │  View full guide →                             │    │  16px / primary-600
│  │▊ │                                                │    │
│  └──┴────────────────────────────────────────────────┘    │
│              ↕ 24px gap                                    │
│  ┌─────────────────────────┬─────────────────────────┐    │
│  │  BLOCK 4a: Payment      │  BLOCK 4b: Internet     │    │
│  │                         │                         │    │
│  │  🟢 Payment              │  🟢 Internet             │    │  18px / 600 (H3)
│  │                         │                         │    │
│  │  Foreign cards work     │  Roaming eSIM keeps     │    │  14px / text-secondary
│  │  on Alipay              │  your apps working      │    │
│  │                         │                         │    │
│  │  Learn more →           │  Learn more →           │    │  14px / primary-600
│  │                         │                         │    │
│  └─────────────────────────┴─────────────────────────┘    │
│                                                           │
└───────────────────────────────────────────────────────────┘
```

### Desktop Measurements

| Element | Spec |
|---------|------|
| **Max content width** | 768px, centered on screen |
| **Side padding** | 24px each side → content width = 720px |
| **Block 1 — Headline** | 1 line at 32px, height: ~48px |
| **Block 2 — Detector** | height: 48px. Country name left, change trigger right. |
| **Block 3 — Visa Summary** | padding: 24px. Verdict + badge on same line. |
| **Block 4 — Readiness Cards** | 2 cards side by side. Each: (720 - 16px gap) / 2 = **352px**. Padding: 20px. |
| **Gaps between blocks** | 24px (`space-6`) |

---

## 4. Block-by-Block Specification

### 4.1 Block 1 — Headline

| Property | Mobile | Desktop |
|----------|--------|---------|
| Font | 24px / 1.3 / 700 | 32px / 1.2 / 700 |
| Color | `text-primary` | `text-primary` |
| Lines | 2 | 1 |
| Alignment | Left | Left |
| Max characters | ~40 | ~50 |

Copy: **"Your guide to visiting China, right now."**

Rules:
- No subtitle, no description paragraph
- No logo or branding in this area (logo goes in nav bar, which is outside first-screen scope)

### 4.2 Block 2 — Country Detector

```
Mobile:
┌─────────────────────────────────┐
│  🇺🇸 United States      [Change]│  ← single row
└─────────────────────────────────┘

Desktop:
┌─────────────────────────────────────────────────────┐
│  🇺🇸 United States                [Change country ▾]│
└─────────────────────────────────────────────────────┘
```

| Property | Spec |
|----------|------|
| Height | 48px |
| Background | `bg-card` (#FFFFFF) |
| Border | 1px solid `border` |
| Border-radius | 12px |
| Padding | 12px 16px |
| Country name | Body font, `text-primary` |
| Change trigger | Body font, `primary-600`, right-aligned |
| Auto-detection | IP-based, shows detected country on load |
| Interaction | Click `[Change]` → opens searchable combobox dropdown |

Rules:
- The detector control itself stays a single-row 48px selector
- Optional helper copy may sit above the selector for detection source or seasonal note, but keep it to one compact secondary line when possible
- If geo detection is unavailable or unsupported, show a neutral prompt and require manual selection; do not default to another country

When combobox opens:
- Search input at top
- Scrollable list of `emoji + country name`
- Keyboard navigable
- Max height: 320px (mobile), 400px (desktop)

### 4.3 Block 3 — Visa Summary Card (Primary Card)

This is the most important element on the page.

```
┌──┬──────────────────────────────────────┐
│  │  padding-top: 20px (m) / 24px (d)    │
│  │                                      │
│▊ │  [Verdict line]          [Badge]     │  ← Row 1
│▊ │                                      │
│  │  12px gap                             │
│▊ │                                      │
│▊ │  [Label: Best entry method]          │  ← Row 2 label
│▊ │  [Method description]               │  ← Row 2 value
│▊ │                                      │
│  │  12px gap                             │
│▊ │                                      │
│▊ │  [Supporting detail]              │  ← Row 3
│▊ │                                      │
│  │  16px gap                             │
│▊ │                                      │
│▊ │  [CTA link]                          │  ← Row 4
│  │                                      │
│  │  padding-bottom: 20px (m) / 24px (d) │
└──┴──────────────────────────────────────┘
```

#### Row details

| Row | Content | Font | Color |
|-----|---------|------|-------|
| **1a — Verdict** | "✅ Yes, visa-free (30 days)" | Verdict: 18px/20px, 600 | `text-primary` |
| **1b — Badge** | "Easy" / "Transit only" / "Visa required" | Caption: 13px/14px, 600 | White text on status-color bg, border-radius 4px, padding 2px 8px |
| **2a — Label** | "Best entry method" | Caption, 400 | `text-secondary` |
| **2b — Value** | "Use 30-day visa-free entry. No visa needed." | Body, 400 | `text-primary` |
| **3 — Supporting detail** | "Valid until December 31, 2026" | Caption, 400 | `text-secondary` |
| **4 — CTA** | "View full guide →" | Body, 400 | `primary-600` |

> **Note:** CTA text is generic ("View full guide →") for MVP consistency. May evolve to context-specific text (e.g., "See visa-free details →" / "See transit rules →" / "See visa requirements →") in a future iteration.

#### Left status bar

| Property | Spec |
|----------|------|
| Width | 4px |
| Height | Full card height |
| Border-radius | 12px 0 0 12px (follows card's left corners) |
| Color | `status-green` / `status-amber` / `status-red` |

#### Three difficulty states

**Easy (visa-free):**
```
│▊ │  ✅ Yes, visa-free (30 days)    [Easy]          │
│▊ │  Best entry method                               │
│▊ │  Use 30-day visa-free entry. No visa needed.     │
│▊ │  Valid until December 31, 2026                    │
│▊ │  View full guide →                               │
```
Bar: green. Badge: green bg.

**Medium (transit only):**
```
│▊ │  ⚠️ Transit visa-free only (240h) [Transit only] │
│▊ │  Best entry method                                │
│▊ │  Use 240-hour transit visa-free via major cities.  │
│▊ │  Requires onward ticket to a third country.        │
│▊ │  View full guide →                                │
```
Bar: amber. Badge: amber bg.

**Hard (visa required):**
```
│▊ │  ❌ Visa required              [Visa required]    │
│▊ │  Best entry method                                │
│▊ │  Apply for L visa (tourist) at Chinese embassy.    │
│▊ │  Processing time: 4–7 business days.               │
│▊ │  View full guide →                                │
```
Bar: red. Badge: red bg.

### 4.4 Block 4 — Readiness Cards

Two cards, side by side by default. May stack to single column on very narrow viewports or when content overflows.

**Layout rule:** Two-column is the default, not a hard constraint. Use CSS container query or min-width check — if each card cannot maintain at least 150px content width, stack to single column.

```
Single card structure:

┌─────────────────────────┐
│  padding: 16px (m/d)     │
│                         │
│  🟢 Payment              │  ← Row 1: dot + title
│                         │
│  8px gap                 │
│                         │
│  Foreign cards work     │  ← Row 2: one-line conclusion
│  on Alipay              │
│                         │
│  12px gap                │
│                         │
│  Learn more →           │  ← Row 3: CTA
│                         │
│  padding-bottom: 16px    │
└─────────────────────────┘
```

| Row | Font | Color |
|-----|------|-------|
| **Dot + Title** | H3: 16px/18px, 600 | Dot: `status-green`. Title: `text-primary` |
| **Conclusion** | Caption: 13px/14px, 400 | `text-secondary` |
| **CTA** | Caption: 13px/14px, 400 | `primary-600` |

#### Card content per panel

| Card | Status | Conclusion | CTA target |
|------|--------|------------|------------|
| **Payment** | 🟢 Ready | "Foreign cards work on Alipay" | `/payment` detail page |
| **Internet** | 🟢 Ready | "Roaming eSIM keeps your apps working" | `/internet` detail page |

Rules:
- Status dot color may vary by country (e.g., if a country has payment restrictions → 🟡)
- Conclusion text is dynamic, driven by country data
- Max 2 lines for conclusion text, truncate with ellipsis if longer

---

## 5. Responsive Behavior

### Breakpoint

Only one breakpoint needed:

| Breakpoint | Layout |
|------------|--------|
| **< 640px** | Mobile layout (single column readiness cards if needed, but default is 2-col) |
| **≥ 640px** | Desktop layout (768px centered) |

### What changes between mobile and desktop

| Element | Mobile | Desktop |
|---------|--------|---------|
| Side padding | 16px | 24px |
| Block gaps | 16px | 24px |
| H1 | 24px | 32px |
| Visa Summary padding | 20px | 24px |
| Verdict + Badge | May wrap to 2 lines | Same line |
| Readiness card width | ~163px each | ~352px each |
| Readiness card padding | 16px | 20px |

### What stays the same

- 4-block structure (no reordering)
- Two-column readiness cards as default (single-column fallback allowed when content overflows or viewport is very narrow)
- Left status bar on Visa Summary
- All content rules (Layer 1 + Layer 2 only)

---

## 6. Wireframe Checklist

Before moving to implementation, verify:

- [ ] All 4 blocks fit within mobile viewport (667px) for typical content (slight overflow OK for long text)
- [ ] Visa Summary shows all 3 difficulty states correctly (Easy / Medium / Hard)
- [ ] Status badge is visible and readable alongside verdict text
- [ ] Readiness cards default to 2-column, gracefully stack to 1-column if needed
- [ ] Country Detector combobox is searchable, not native select
- [ ] No Layer 3 content (tables, steps, sources) appears in any first-screen card
- [ ] All colors match design system v1.1 tokens
- [ ] All font sizes match the type scale
- [ ] CTA links use text link style, not buttons

## Appendix A: Global Shell Reference

> Outside the first-screen wireframe, but required whenever a shared site header/footer is implemented.
> First shell implementation brief: [global-shell-v1.md](/Users/kuomac/chinatravelstatus/docs/iterations/global-shell-v1.md)

### A.1 Header Principles

- Header sits above the homepage first-screen and above detail-page content
- Brand stays compact: product name plus optional one-line supporting copy only when space allows
- Header must feel lighter than the homepage H1
- Navigation should prefer text links over large pills or button-like treatments
- No detector state, no visa verdicts, no promotional subheadings
- Primary links should reflect common traveler tasks first; `Updates` is a secondary/support destination

### A.2 Header Reference Layouts

```
Mobile
┌─────────────────────────────────┐
│ China Travel Status             │
│ Payment Internet Transport ...  │  ← light horizontal nav row
└─────────────────────────────────┘

Desktop
┌─────────────────────────────────────────────────────┐
│ China Travel Status        Payment ... Flights ...  │
└─────────────────────────────────────────────────────┘
```

Rules:
- First shell iteration targets 5 primary links in the header
- Keep the total shell width aligned to the same 768px centered content frame
- Active state should rely on subtle text emphasis, underline, or border cue, not large filled controls
- If supporting copy makes the header feel crowded, remove it before reducing navigation clarity
- On mobile, prefer one intentional nav component over scattered wraps; a single horizontal task-nav row is acceptable and preferred when it reads more clearly
- Keep the header composition balanced within the same content frame on both desktop and mobile; exact alignment may vary if the overall result is cleaner
- Keep the mobile nav as a light text-link row; avoid capsule containers or button-bar treatments that feel detached from the content flow
- Keep nav link type size and spacing visually balanced across breakpoints; prefer scrolling and spacing first, but allow modest adjustments when they improve the result

### A.3 Footer Reference Layouts

```
┌─────────────────────────────────────────────────────┐
│ China Travel Status                                 │
│ Short about line                                    │
│                                                     │
│ TRUST & SUPPORT                                     │
│ About  Data sources  Contact  Updates archive       │
│                                                     │
│ Disclaimer: Travel rules and payment support can    │
│ change. Check official sources before booking.      │
│                                                     │
│ © 2026 China Travel Status                          │
└─────────────────────────────────────────────────────┘
```

Rules:
- Footer content priority is trust first, navigation second
- Footer may contain a few trust/support links, but should not mirror the full header nav
- Disclaimer text is required in the first footer iteration
- About / Data sources / Contact / Updates archive must each resolve to an actual destination or an explicit temporary trust destination allowed by the PRD
- Footer should read as two levels: content block first, legal row second
- The upper content block may rely on spacing and grid structure alone; avoid unnecessary card wrappers or heavy background treatment
- Trust links may stack on desktop and wrap on mobile if that improves clarity
- Keep copyright copy short; on narrow screens it may sit on its own line rather than forcing a single crowded row
- Language selector remains future scope only

### A.4 Shell Checklist

- [ ] Header does not outrank the homepage H1 visually
- [ ] Header links remain readable on mobile without a hamburger menu
- [ ] Active state is subtle and consistent
- [ ] Footer includes About / Data sources / Contact
- [ ] Footer includes Updates archive
- [ ] Footer includes disclaimer text
- [ ] Footer includes short copyright text that stays readable on mobile
- [ ] Footer does not become a duplicate sitemap

---

## Appendix B: Below the Fold (Future Scope)

> Not part of the first-screen wireframe. Included here as reference notes only. Do not design or implement these sections in Phase 1.

```
──────────── FOLD LINE ────────────

Section A: Visa Detail Preview
  - Expandable content from Visa Summary
  - Alternatives, sources, last verified
  - Links to /visa/[country] detail page

Section B: Live Updates Feed (Phase 2)
  - Latest policy changes
  - 3–5 recent items

Section C: Footer
  - About / Data sources / Contact
  - Disclaimer text
  - Language selector (future)

──────────── END ────────────
```
