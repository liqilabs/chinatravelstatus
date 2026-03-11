# Global Shell v1

> Iteration brief for the first documented header/footer pass.

**Version:** 0.1
**Date:** 2026-03-11
**Status:** Draft

---

## 1. Why This Exists

The repo now has enough routes that a shared header/footer is useful, but the current source-of-truth docs only weakly reference those areas. That gap makes shell implementation drift toward arbitrary styling and low-signal copy.

This iteration exists to define the first acceptable product shell before more UI work continues.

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
- Supporting line: one short descriptive sentence only
- Primary links:
  - Payment
  - Internet
  - Transport
  - Updates
- First shell iteration targets 4 primary links, with up to 2 secondary links only when needed
- Secondary links if space or wrapping is needed:
  - Flights
  - Hotels

### Footer

- Product name
- One short about line
- Trust links:
  - About
  - Data sources
  - Contact
- Disclaimer text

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
