# CLAUDE.md

> A structured travel status dashboard for foreigners visiting China

> Read `AGENTS.md` and the source-of-truth docs listed there before writing code. If this file conflicts with them, follow `AGENTS.md` and the relevant docs. This file is implementation support only.

## Reading Order

1. `AGENTS.md`
2. Relevant source-of-truth docs (`docs/PRD.md`, `docs/wireframe-homepage.md`, `docs/ui-design-system.md`, `docs/visa-schema.md`)
3. `CLAUDE.md`

## Usage Boundaries

- Use this file for current code layout, common task entry points, and verification commands.
- Do not treat this file as the source of truth for product scope, frozen UI behavior, or visa decision rules.
- Prefer stable rules from `AGENTS.md` and the docs when this file becomes stale.
- See `docs/README.md` for the current doc-role split between source-of-truth docs, implementation briefs, proposals, and archive notes.
- For new features: use `docs/proposals/` while the change is under review, attach wireframes only for user-facing page-structure or UX-flow changes, use `docs/implementation/` for larger implementation briefs, use `tasks/todo.md` for smaller execution notes, and fold accepted decisions back into `docs/PRD.md` and the relevant source-of-truth docs before implementation becomes the default expectation.

## Project Overview

**Product positioning**: a structured, data-driven travel decision tool, not a traditional blog  
**Core value**: open the site, instantly see your country status, know what to prepare  
**Tech stack**: Next.js 16 + React 19 + Tailwind CSS 4 + Cloudflare Workers

## Current Status

### Implemented Features

- Home dashboard: CF-IPCountry geo detection + localStorage persistence; homepage first screen follows the 4-block layout (Headline, CountryDetector, VisaSummary, Payment/Internet), with additional flights/hotels pages and content elsewhere on the site
- Multi-country visa data: covers all four entry paths across P1/P2/P3/P4, with `sources` + `lastVerified` per country
- Detail pages: `/visa/[country]` (multiple countries), `/payment`, `/internet`, `/flights`, `/hotels`
- Brand logo support: Brandfetch CDN integration for brand icons on detail pages
- SEO foundation: `sitemap.xml`, `robots.txt`, FAQ JSON-LD, per-page metadata
- Test coverage: rules-layer tests plus full-country regression coverage

### Technical Architecture

```text
src/
├── app/
│   ├── page.tsx                    # Homepage (dynamic route, reads CF-IPCountry header)
│   ├── visa/[country]/page.tsx     # Visa detail page (statically generated, multiple countries)
│   ├── payment/page.tsx            # Payment guide (static)
│   ├── internet/page.tsx           # Internet guide (static)
│   ├── flights/page.tsx            # Flights guide (static)
│   ├── hotels/page.tsx             # Hotels guide (static)
│   ├── sitemap.ts                  # Sitemap generator
│   └── robots.ts                   # robots.txt
├── components/
│   ├── HomePage.tsx                # Homepage controller (localStorage > supported geo > neutral state)
│   ├── CountryDetector.tsx         # Country selector (searchable combobox)
│   ├── VisaSummaryCard.tsx         # Visa status card
│   ├── ReadinessCard.tsx           # Payment/Internet/Flights/Hotels cards
│   ├── DetailPageLayout.tsx        # Shared layout for detail pages
│   ├── BrandLogo.tsx               # Brand logo component (Brandfetch CDN)
│   ├── visa/                       # 8 visa section components
│   └── content/                    # 4 shared content components
├── data/
│   ├── types.ts                    # Type definitions (CountryVisaData, VisaDetailData)
│   ├── countries.ts                # Country data (explicit country records)
│   ├── rules.ts                    # Business logic (generateDashboard, generateVisaDetail)
│   ├── readiness.ts                # Payment/Internet readiness data
│   ├── payment-content.ts          # Payment page content
│   ├── internet-content.ts         # Internet page content
│   ├── flights-content.ts          # Flights page content
│   └── hotels-content.ts           # Hotels page content
└── lib/
    └── jsonld.ts                   # FAQ JSON-LD helpers
```

### Core Data Logic

**Visa entry priority** (Priority 1-4):

1. **P1 Unilateral visa-free**: unilateral visa-free entry (for example US, GB, JP, AU)
2. **P2 Bilateral visa-free**: bilateral mutual visa-free entry (for example SG, TH, MY)
3. **P3 Transit visa-free**: 240-hour transit visa-free entry (for example MX, ID, ZA)
4. **P4 Regular visa**: visa required (for example NG, PH, IN)

**Entry difficulty**:

- `easy`: `visaFree.eligible = true`
- `medium`: `transitVisaFree.eligible = true` while `visaFree = false`
- `hard`: both are false

**Country resolution** (homepage state resolution):

1. User selection in localStorage
2. CF-IPCountry header detection, but only when the country is supported
3. Otherwise fall back to the neutral choose-country state

## Key Constraints

### Strong-Constraint Docs

These docs should be treated as frozen or strong constraints unless the user explicitly asks to revise them or a requirements review determines they need to change:

- `docs/ui-design-system.md`: color, typography, and spacing rules
- `docs/wireframe-homepage.md`: homepage layout rules
- `docs/visa-schema.md`: visa data schema

### Code Conventions

- Country code: canonical value is uppercase ISO alpha-2 (for example `"US"`), lookup key is lowercase (for example `"us"`)
- Source attribution: every country must have `sources[].url` plus `lastVerified`
- Testing requirement: every new country must pass both `generateDashboard` and `generateVisaDetail` regression coverage
- CTA safety: all CTAs must point to existing routes and use `resolvedCode` rather than raw input
- Brand logo:
  - Uses the Brandfetch Logo API (`cdn.brandfetch.io`)
  - Client ID is defined in `BrandLogo.tsx`
  - URL format: `https://cdn.brandfetch.io/{domain}/fallback/404/{type}?c={CLIENT_ID}`
  - Default `type=icon`; some brands may use `logo` or `symbol` instead
  - The data layer supplies the brand `domain`; the component builds the CDN URL
  - Failures should hide gracefully via `onError`

## Common Tasks

### Add a New Country

1. Add or update an explicit country record in `src/data/countries.ts`. Make the facts correct first and keep country differences explicit before considering reuse.
2. Add payment/internet readiness data in `src/data/readiness.ts`.
3. Run `npm run test` to ensure regression coverage passes.
4. Run `npm run build` to verify static page generation.

### Modify Visa Logic

- Core functions live in `src/data/rules.ts`:
  - `getEntryDifficulty()`: returns `easy` / `medium` / `hard`
  - `getBestEntryMethod()`: returns the P1-P4 recommendation
  - `generateDashboard()`: builds homepage card data
  - `generateVisaDetail()`: builds full detail-page data

### Debug Homepage State

- Server side: `src/app/page.tsx` reads the CF-IPCountry header
- Client side: `src/components/HomePage.tsx` manages localStorage and client state
- Key flow: `detectedCountry` (server) -> `selectedCountryCode` (client state) -> `resolvedCode` (guaranteed valid)

## Verification Commands

```bash
npm run test    # Run the test suite
npm run build   # Build the production app (homepage dynamic, detail pages static)
npm run lint    # Run ESLint
npm run dev     # Start local development server
```

## Known Limitations

- Country coverage: only some countries are currently supported; unsupported countries should stay in neutral choose-country / unsupported state rather than borrowing another country's result
- Source URLs: some countries still rely on embassy landing pages where no better official page exists
- Test coverage: there are still no HomePage component-level tests for localStorage/geo resolution

## References

- PRD: `docs/PRD.md`
- Visa schema: `docs/visa-schema.md`
- UI design system: `docs/ui-design-system.md`
- Wireframe: `docs/wireframe-homepage.md`
- Implementation log: `tasks/todo.md`

## Stale-Risk Notes

- "Current status" and "implemented features" are implementation snapshots and may become stale before the code changes again.
- This file describes the current implementation state. It does not independently approve new product behavior, page structure, or data abstractions.
