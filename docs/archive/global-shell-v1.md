# Global Shell v1

> Archived on 2026-03-13 after shell rules were folded back into `docs/PRD.md`, `docs/wireframe-homepage.md`, and `docs/ui-design-system.md`.
>
> Historical reference only. Do not use this file as source of truth for new implementation work.

**Version:** 0.2
**Date:** 2026-03-11
**Status:** Archived

---

## 1. Why This Exists

The main docs now define the shell direction clearly enough to support implementation, but the first shell pass still benefits from a short iteration brief that collects the route priorities, trust-footer scope, and non-goals in one place.

This brief exists to keep the first shared header/footer pass aligned without reopening the broader homepage and design-system decisions.

---

## 2. Goals

- Add a shared global shell that helps users move between live modules
- Keep the homepage first-screen hierarchy untouched
- Make the footer a trust layer, not a duplicate navigation block
- Align shell copy with the product positioning: structured, regularly maintained, practical

---

## 3. Non-Goals

- No hamburger menu
- No dropdown navigation
- No sticky or floating header behavior
- No search box in the shell
- No marketing hero copy in the header
- No dedicated language selector yet
- No redesign of homepage first-screen cards

---

## 4. Scope

### In Scope

- Shared header across homepage and detail pages
- Shared footer across homepage and detail pages
- Route prioritization for shell navigation
- Footer disclaimer and trust links
- Metadata copy alignment with the shell positioning

### Out of Scope

- New About page content system
- Full data-source index page
- Contact form
- Visual redesign of card components

---

## 5. Content Model

### Header

- Brand: `China Travel Status`
- Supporting line: optional one short descriptive sentence only
- Primary links:
  - Payment
  - Internet
  - Transport
  - Flights
  - Hotels
- First shell iteration targets 5 primary links in the header
- On mobile, prefer a single horizontal scroll row over loose multi-line wrapping
- Keep brand and nav cleanly aligned within the content frame; exact alignment may vary by breakpoint if the result is more balanced
- Keep the mobile task-nav light and text-led; avoid capsule bars or other self-contained control groups that visually detach from the page content
- Keep nav link size readable across breakpoints; use spacing and overflow behavior first, and allow modest type adjustments when they clearly improve clarity and overall balance

### Footer

- Product name
- One short about line
- Trust links:
  - About
  - Data Sources
  - Contact
- Trust-group label may use `Trust & Support`
- Disclaimer text
- Short copyright line

Preferred temporary destination order:
1. dedicated placeholder page
2. homepage anchor to an explicit trust section
3. external official source page

Allowed temporary trust destinations:
- dedicated placeholder page
- homepage anchor to an explicit trust section
- external official source page

Not allowed:
- dead links
- undocumented placeholders
- generic repeats of top-nav destinations

---

## 6. Visual Direction

- Use the existing neutral background and border system
- Keep nav links understated
- Prefer text emphasis and subtle border cues for active state
- Do not use filled chip-style navigation as the default shell pattern
- The shell must feel lighter than the page content it wraps
- Remove supporting copy before compressing or demoting primary task links
- Footer should have a clearer top content area and a separate lower legal row
- Secondary nav should read as support navigation, not a second primary row
- The footer top block should not rely on a card wrapper or tinted panel by default; spacing and alignment should carry the structure
- Recommended short shell copy: `Structured, regularly maintained travel status for foreign visitors to China.`

---

## 7. Acceptance Criteria

- Homepage H1 remains visually stronger than the header
- Header does not contain country selection or dynamic status content
- Header navigation works on mobile without introducing a menu system
- Footer includes trust links and disclaimer text
- Footer does not repeat the full header link set
- Shell copy does not claim real-time coverage
- Desktop and mobile layouts both fit the existing 768px centered frame

---

## 8. Follow-Up

After this iteration is implemented and reviewed:

1. If the shell works, fold any durable decisions back into the main docs.
2. If trust destinations need dedicated pages, create them as a separate iteration.
3. If the route set grows beyond a flat wrap layout, revisit navigation rules in a later iteration.
