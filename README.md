# ChinaTravelStatus

[![CI](https://github.com/liqilabs/chinatravelstatus/actions/workflows/ci.yml/badge.svg)](https://github.com/liqilabs/chinatravelstatus/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020)](https://developers.cloudflare.com/workers/)

A structured, source-backed travel status dashboard for foreign visitors to China.

**Live site:** [chinatravelstatus.com](https://chinatravelstatus.com)

---

## Why This Exists

Essential China travel details — visa-free eligibility, 240-hour transit rules, Alipay/WeChat Pay setup with foreign cards, eSIM access, and 12306 rail booking — are scattered across outdated blog posts and threads.

ChinaTravelStatus replaces long-form travel articles with a **data-first, rules-driven dashboard**: open the site, see your passport country's entry verdict in seconds, and inspect official sources and verification dates on every detail page.

## Key Features

- **Deterministic Visa Decision Engine** — Evaluates every supported passport across 4 canonical entry pathways (`Unilateral 30-day visa-free` → `Bilateral visa-free` → `240-hour transit visa-free` → `Regular visa`), separating raw policy facts from derived verdicts and difficulty ratings.
- **31 Country Guides with Source Attribution** — Static `/visa/[country]` pages backed by official Ministry of Foreign Affairs (MFA), National Immigration Administration (NIA), and embassy citations plus explicit `lastVerified` dates.
- **Claim-Level Trust Verification** — Non-visa guides (`/payment`, `/internet`, `/transport`, `/flights`, `/hotels`) distinguish `Official policy`, `Platform rule`, and `Maintained practical guidance` with traceable sources.
- **Cloudflare Edge Geo Detection** — Detects visitor country via `CF-IPCountry` with localStorage persistence and an explicit neutral fallback for unsupported countries.
- **Live Exchange Rate with Resilient Fallback** — Fetches USD/CNY rates on `/payment` with automatic fallback so builds and pages never break on upstream outages.
- **Mobile-First & SEO-Ready** — Canonical URLs, real data-driven `sitemap.xml` freshness, `robots.txt`, and `WebSite` / `Organization` / `FAQPage` / `BreadcrumbList` / `ItemList` JSON-LD.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS 4
- **Runtime & Deployment:** OpenNext + Cloudflare Workers
- **Testing:** Node built-in test runner (`tsx --test`) — automated regression suites covering visa rules, country facts, trust metadata, JSON-LD safety, sitemap contracts, shell navigation, and UI components

## Project Structure

```text
src/
├── app/                # Next.js App Router pages (/, /visa, /visa/[country], /payment, /internet, /transport, /flights, /hotels, /updates, trust pages)
├── components/         # Shared shell, homepage cards, visa sections, and reusable content patterns
├── data/               # Explicit country facts, deterministic rules engine, non-visa content, and unit/regression tests
├── lib/                # SEO metadata, sitemap contracts, and JSON-LD builders
└── middleware.ts       # Automatic X-Robots-Tag noindex on non-production hosts
docs/
├── PRD.md              # Product specification and trust verification rules
├── visa-schema.md      # Visa data shape and deterministic decision rules
├── wireframe-homepage.md
└── ui-design-system.md # Visual tokens, typography, and component constraints
```

## Quick Start

### Prerequisites

- Node.js 20+
- npm 10+

### Local Development

```bash
git clone https://github.com/liqilabs/chinatravelstatus.git
cd chinatravelstatus
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

All environment variables are optional — the app runs out of the box with zero external keys configured. See [`.env.example`](.env.example):

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional Google Analytics 4 measurement ID (`G-...`). Omit to disable analytics scripts. |
| `NEXT_PUBLIC_BRANDFETCH_CLIENT_ID` | Optional [Brandfetch Logo API](https://brandfetch.com/developers/logo-api) client ID for brand icons on detail pages. Omit to hide remote icons gracefully. |

### Verification

```bash
npm run test
npm run lint
npm run build
```

`npm run build` verifies the standard Next.js production build. Cloudflare Workers deployment uses the OpenNext build commands below.

## Cloudflare Workers Deployment

This project deploys as a Cloudflare Worker via [OpenNext for Cloudflare](https://opennext.js.org/cloudflare).

Local deploy and runtime preview:

```bash
npm run preview
npm run deploy
```

Recommended Cloudflare Workers Builds settings:

| Trigger | Branches | Build command | Deploy command |
| --- | --- | --- | --- |
| Production | `main` | `npx opennextjs-cloudflare build` | `npx wrangler deploy` |
| Non-production | all except `main` | `npx opennextjs-cloudflare build` | `npx wrangler versions upload` |

> Do not use `npm run build` as the Workers Builds command; it runs the plain Next.js build and does not generate `.open-next/worker.js`.

## Contributing

Contributions — especially **new country visa records, policy updates with official sources, and factual corrections** — are very welcome.

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Every policy update must cite an official source URL and pass `npm run test`, `npm run lint`, and `npm run build`.

## License

[MIT](LICENSE) © 2026 Liqi Labs
