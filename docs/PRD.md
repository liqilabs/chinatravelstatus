# ChinaTravelStatus — Product Requirements Document

> The guide for foreigners visiting China

**Version:** 1.6
**Date:** 2026-03-13
**Status:** Draft

---

## 1. Product Overview

### 1.1 Problem

Foreign tourists visiting China face significant uncertainty around entry requirements, payment methods, internet access, and daily transportation. This information is scattered across outdated blog posts, Reddit threads, and individual YouTube videos. There is no single, structured, up-to-date source of truth.

### 1.2 Solution

ChinaTravelStatus is a **structured, regularly maintained travel status dashboard** that gives foreign visitors an instant, at-a-glance overview of everything they need to know before and during their trip to China. Unlike traditional travel blogs, the product uses **status indicators and structured data** instead of long-form articles.

### 1.3 Target Users

- Foreign tourists planning a trip to China
- Business travelers visiting China
- Digital nomads considering China
- Travel content creators covering China

### 1.4 Core Value Proposition

> Open the site → see your country's status instantly → know exactly what to prepare

Zero reading required. Status lights tell you what works, what doesn't, and what to watch out for.

---

## 2. Information Architecture

```
Homepage (Dashboard)
├── Shared shell
│   ├── Header navigation
│   └── Footer trust block
├── First screen
│   ├── Headline
│   ├── Country Detector (Hero)      ← IP-based personalization
│   ├── Visa Summary Card
│   ├── Payment Readiness Card
│   └── Internet Access Card
└── Below the fold
    ├── Flights Panel                ← NEW
    ├── Hotels Panel                 ← NEW
    ├── Transport Status Panel
    ├── Live Updates Feed
    └── SEO Navigation Block         ← static country + core guide links

Detail Pages (SEO)
├── Shared shell
│   ├── Header navigation
│   └── Footer trust block
├── /visa                            ← visa hub route
├── /visa/:country-slug              ← per-country visa info
├── /flights                         ← flight info for foreigners
├── /hotels                          ← hotel booking guide
├── /payment                         ← full payment guide
├── /internet                        ← full internet guide
├── /transport                       ← full transport guide
└── /updates                         ← policy changelog
```

---

## 3. Feature Specifications

### 3.0 Platform Shell

**Priority:** P1
**Delivery phase:** Phase 2 expansion item; important cross-page UX priority, but not launch-blocking for Phase 1
**Position:** Outside homepage first-screen scope; shared across homepage and detail pages

The platform shell provides navigation and trust support for the whole site. It must stay visually secondary to the homepage first-screen and must not absorb any visa, payment, or country-detector logic.
The PRD, homepage wireframe, and UI design-system docs together define the shell rules for the current implementation.

#### Header

- Includes brand link to homepage
- Includes a small set of primary routes for already-live modules only
- Primary navigation should follow traveler task priority, not internal module importance
- First shell iteration targets 5 primary links with no secondary header row
- Must not repeat country detection, visa verdicts, or any other dashboard state
- Must not look like a marketing-site hero or a full sitemap bar
- Supporting copy under the brand is optional and should be removed if it crowds navigation
- On mobile, primary links should prefer a single horizontal scroll row beneath the brand over multi-line wrapping
- Keep brand and primary navigation cleanly aligned within the shared content frame; exact alignment may vary by breakpoint if the result is calmer and more readable
- Keep the mobile nav light and text-led; avoid pill bars, button rails, or other container-heavy treatments
- Keep primary nav links readable and visually balanced across mobile and desktop; avoid forcing fit through aggressive text shrinking or cramped spacing

**Default route priority:**
- `/payment`
- `/internet`
- `/transport`
- `/flights`
- `/hotels`

#### Footer

- Includes trust/support content before navigation density
- Minimum content:
  - About
  - Data Sources
  - Contact
  - Disclaimer text
- Includes a short copyright line
- Trust/support links may be grouped under a simple label such as `Trust & Support`
- Footer should not become a second primary navigation bar
- Language selector remains future scope only

#### Shell Rules

- The homepage first-screen remains: headline, country detector, visa summary card, payment card, internet card
- Header and footer live outside that first-screen height budget
- Shell copy must reinforce the product as a structured, regularly maintained dashboard, not a real-time alert system
- Recommended short shell copy: `Structured, regularly maintained travel status for foreign visitors to China.`
- If a trust link destination does not yet have a dedicated page, the only acceptable temporary destinations are:
  - homepage anchor to an explicit trust section
  - dedicated placeholder page
  - external official source page
- Temporary destinations must not be dead links, generic repeats of top nav, or undocumented placeholders
- Do not add dropdown menus, hamburger menus, or multi-level navigation in the first shell iteration unless the route count makes a flat layout impossible
- Only link to routes or destinations that already exist
- Footer legal copy should stay concise; prefer short copyright text such as `© 2026 China Travel Status`
- If the footer bottom row does not fit cleanly on one line, it should stack or wrap gracefully rather than compressing text

#### Acceptance Criteria

- Brand is visible, but the homepage H1 remains the primary visual focus
- Header is useful for cross-page movement without overpowering page content
- Footer provides trust/disclaimer support, not just repeated links
- Footer minimum implementation includes actual destinations or explicit temporary destinations for About, Data Sources, and Contact
- Footer copyright remains short and readable on mobile
- Shell behavior is consistent on homepage and detail pages
- Shell does not introduce new product claims that exceed the documented data model or maintenance process

### 3.1 Country Detector (Hero Section)

**Priority:** P0
**Position:** Top of homepage, above the fold

#### Behavior

1. On page load, detect user's country via the deployment platform's geo headers (for the current stack, `CF-IPCountry` on Cloudflare)
2. Use the detected country to personalize the homepage panels
3. Allow manual country selection via dropdown
4. Persist user's country choice in localStorage for return visits

#### Display

```
┌────────────────────────────────────────────────┐
│                                                │
│  🇺🇸 Looks like you're from the United States  │
│                                                │
│  [Not from US? Change country ▾]               │
│                                                │
└────────────────────────────────────────────────┘
```

#### Key Details

- Use "Looks like you're from..." phrasing (IP detects location, not nationality)
- Always show manual override — IP detection is not 100% accurate
- Country selection updates all panels on the page (visa, payment tips, etc.)
- The selector control itself remains a single-row country picker; visa/payment summaries belong to the homepage cards, not inside the detector row
- If geo detection is missing or unsupported, show a neutral "choose your country" state; do not default to another country
- If a detected or manually selected country is not yet supported by the visa dataset, keep the detector usable and show an explicit neutral unsupported-country state rather than falling back to another country's result
- MVP supports the top 30 countries first; expand toward all countries with China visa policies over time
- For Southern Hemisphere countries (e.g., Australia, New Zealand, Brazil, South Africa), display a seasonal note: "Note: China's winter (Dec–Feb) is opposite to your summer"

---

### 3.2 Entry / Visa Status Panel

**Priority:** P0
**This is the most critical panel in the entire dashboard.**

#### Visa Policy Categories

China currently has 4 distinct entry pathways. The dashboard must clearly distinguish between them:

| Category | Duration | Countries | Policy Type |
|----------|----------|-----------|-------------|
| **Unilateral 30-day visa-free** | 30 days | ~50 countries | Temporary (until 2026-12-31, subject to extension) |
| **Bilateral mutual visa-free** | 30 days | ~30 countries | Permanent or long-term agreements |
| **240-hour transit visa-free** | 10 days (240h) | 55 countries | Permanent policy, requires onward ticket to third country |
| **Visa required** | Varies | All other countries | Must apply at Chinese embassy/consulate |

The country examples below are illustrative product copy, not the canonical policy dataset. The authoritative per-country eligibility data lives in the structured visa records and decision rules.

##### Category 1: Unilateral 30-Day Visa-Free (Until 2026-12-31)

~50 countries. Ordinary passport holders can enter China without a visa for up to 30 days for tourism, business, visiting relatives, or transit.

Eligible countries include: Andorra, Argentina, Australia, Austria, Bahrain, Belgium, Brazil, Bulgaria, Canada (from 2026-02-17), Chile, Croatia, Cyprus, Czech Republic, Denmark, Estonia, Finland, France, Germany, Greece, Hungary, Iceland, Ireland, Italy, Japan, Kuwait, Latvia, Liechtenstein, Luxembourg, Malta, Monaco, Montenegro, Netherlands, New Zealand, North Macedonia, Norway, Oman, Peru, Poland, Portugal, Romania, Saudi Arabia, Slovakia, Slovenia, South Korea, Spain, Sweden, Switzerland, UK (from 2026-02-17), Uruguay.

Key rules:
- Passport must be valid for at least 6 months from date of entry
- Maximum 30 days per entry — cannot be extended in-country
- Purposes: tourism, business, visiting relatives, exchange visits, transit
- This is a temporary policy subject to renewal by the Chinese government

##### Category 2: Bilateral Mutual Visa-Free (Permanent/Long-Term)

~30 countries with mutual agreements. Same 30-day stay per visit.

Includes: Singapore, Malaysia, Thailand, Brunei, UAE, Maldives, Kazakhstan, Albania, Armenia, Azerbaijan, Barbados, Bahamas, Belarus, Bosnia and Herzegovina, Ecuador, Fiji, Georgia, Grenada, Mauritius, Qatar, San Marino, Serbia, Seychelles, Suriname, Tonga, Uzbekistan, and others.

##### Category 3: 240-Hour Transit Visa-Free

55 countries eligible. Travelers transiting through China can stay up to 240 hours (10 days) without a visa.

Key requirements:
- Must hold valid passport (3+ months validity) AND confirmed onward ticket to a **third country** (not the country you came from)
- Must enter and exit through one of 65 designated ports
- Stay limited to designated areas (24 provinces/regions)
- Cannot be used for round-trip travel (A → China → A)

Available at 65+ ports across 24 provinces including: Beijing, Shanghai, Guangzhou, Shenzhen, Chengdu, Xi'an, Kunming, Xiamen, Qingdao, Wuhan, Zhengzhou, Tianjin, Dalian, Shenyang, Chongqing, and more.

##### Category 4: Visa Required

All countries not covered by the above policies must apply for a visa at a Chinese embassy or consulate before travel.

Common visa types:
- L visa (tourist)
- M visa (business)
- F visa (exchange/visit)
- S visa (family visit)

#### Dashboard Display

The panel leads with a **Quick Verdict** — a 2-second answer to the user's core question, followed by a **Best Entry Method** recommendation and details.

**For a visa-free country (e.g., United Kingdom):**

```
┌──────────────────────────────────────────────────────┐
│  🛂 Entry Status                                     │
│                                                      │
│  Can you visit China?                                │
│  🇬🇧 United Kingdom → ✅ Yes, visa-free (30 days)    │
│  Entry difficulty: Easy                              │
│                                                      │
│  ── Best Entry Method ──                             │
│  Use 30-day visa-free entry.                         │
│  No visa application needed.                         │
│                                                      │
│  📋 Policy: Unilateral visa-free (temporary)         │
│  📅 Valid until: December 31, 2026                   │
│  🪪 Passport validity: 6+ months required            │
│                                                      │
│  [View full details for your country →]              │
│                                                      │
└──────────────────────────────────────────────────────┘
```

**For a transit-only country (not visa-free, but eligible for 240h transit):**

```
┌──────────────────────────────────────────────────────┐
│  🛂 Entry Status                                     │
│                                                      │
│  Can you visit China?                                │
│  🇲🇽 Mexico → ⚠️ Transit visa-free only (240h)       │
│  Entry difficulty: Medium                            │
│                                                      │
│  ── Best Entry Method ──                             │
│  Use 240-hour transit visa-free via Shanghai/Beijing. │
│  Requires onward ticket to a third country.          │
│                                                      │
│  📋 Policy: 240-hour transit visa-free               │
│  🪪 Passport validity: 3+ months required            │
│  [View full entry guide →]                           │
│                                                      │
└──────────────────────────────────────────────────────┘
```

**For a visa-required country:**

```
┌──────────────────────────────────────────────────────┐
│  🛂 Entry Status                                     │
│                                                      │
│  Can you visit China?                                │
│  🇳🇬 Nigeria → ❌ Visa required                       │
│  Entry difficulty: Hard                              │
│                                                      │
│  ── Best Entry Method ──                             │
│  Apply for L visa (tourist) at Chinese embassy.      │
│  Processing time: 4–7 business days.                 │
│                                                      │
│  [View full visa application guide →]                │
│                                                      │
└──────────────────────────────────────────────────────┘
```

#### Quick Verdict Design

The "Can you visit China?" block is designed to be:
- **Instantly scannable** — user gets the answer in 2 seconds
- **SEO snippet-friendly** — structured for Google featured snippets
- **Shareable** — clean format for social media screenshots

Entry difficulty scale:
| Level | Meaning | Rule |
|-------|---------|------|
| Easy | Visa-free entry, no application needed | Country is in unilateral 30-day OR bilateral mutual visa-free list |
| Medium | Transit visa-free available, some conditions apply | Country is eligible for 240-hour transit visa-free only (not in visa-free list) |
| Hard | Must apply for visa at embassy before travel | Country is not in any visa-free or transit visa-free list |

#### Best Entry Method Priority

The system must recommend exactly one "Best Entry Method" per country, determined by this fixed priority (highest first):

```
Priority 1: Unilateral 30-day visa-free
Priority 2: Bilateral mutual visa-free (30 days)
Priority 3: 240-hour transit visa-free
Priority 4: Regular visa application (L/M/F/S)
```

Rules:
- Always recommend the highest-priority option available for the user's country
- If Priority 1 and Priority 2 both apply, use Priority 1 (temporary policy is more relevant to display)
- If only Priority 3 applies, clearly state the third-country requirement in the recommendation
- If only Priority 4 applies, recommend L visa (tourist) as the default because the homepage has no trip-purpose input; mention other types in "All Visa Options" / detail-page content
- Never show multiple "Best" options — the recommendation must be singular and decisive

#### Data Source Attribution

All visa data must include source attribution:
- **Source**: Chinese Ministry of Foreign Affairs / National Immigration Administration
- **Last verified**: YYYY-MM-DD (date of last manual verification)
- Display source and verification date on detail pages; homepage first-screen cards should omit them
- This builds trust and makes maintenance accountable

#### Data Points Per Country

| Field | Type | Example |
|-------|------|---------|
| Primary entry pathway | Status | ✅ Visa-free / ⚠️ Transit only / ❌ Visa required |
| Visa category | Tag | Unilateral / Bilateral / Transit / Required |
| Maximum stay duration | Text | 30 days / 240 hours |
| Policy validity period | Date | Until 2026-12-31 (for temporary policies) |
| Policy type | Tag | Temporary / Permanent |
| Passport validity requirement | Text | 6+ months / 3+ months |
| Transit visa-free eligibility | Status | ✅ Eligible / ❌ Not eligible |
| Transit stay limit | Text | 240 hours (10 days) |
| Number of available transit ports | Number | 65 ports across 24 provinces |
| Required documents | List | Varies by category |
| Visa application info (if needed) | Text | Embassy link, processing time, common visa types |
| Last policy update date | Date | 2026-02-17 |

#### Detail Page: `/visa/:country-slug`

Each country gets a dedicated page with 6 core content sections. FAQ and source/support blocks sit below these sections and are not counted as extra content sections. Content adapts by visa category:

**Section 1: Entry Summary (Quick Verdict)**
```
Can you visit China visa-free?
🇬🇧 United Kingdom → ✅ Yes, 30 days
Entry difficulty: Easy
Source: Ministry of Foreign Affairs | Verified: 2026-03-01
```

**Section 2: Best Entry Method**
- Clear recommendation of the optimal entry pathway
- Example: "Use 30-day visa-free entry. No visa application needed."
- For countries with multiple options, explain which is simplest

**Section 3: All Visa Options**
- Full list of available entry pathways for this country
- Visa-free (if eligible), transit visa-free (if eligible), regular visa
- Comparison table when multiple options exist

**Section 4: Requirements**
- Documents needed for the recommended entry method
- Passport validity requirements
- Other requirements (return ticket, hotel booking, etc.)

**Section 5: Entry Ports** (for transit visa-free)
- Representative sample ports plus the total number of eligible ports
- Designated stay areas and regional restrictions
- Map or visual if possible

**Section 6: Visa Application Guide** (for visa-required countries)
- How to find the nearest Chinese embassy/consulate
- Application process step-by-step
- Processing time and fees
- Common rejection reasons and how to avoid them

**Every page also includes:**
- FAQ section (for SEO featured snippets)
- Source attribution with verification date
- "Is this still accurate?" feedback button (Phase 3)
- Internal links to Payment, Internet, and other panels

**SEO Target Keywords:**
- `china visa requirements for [country] citizens`
- `china visa free countries 2026`
- `china transit visa free [hours]`
- `do [country] citizens need a visa for china`
- `china visa free policy [year]`
- `china 240 hour transit visa free`

---

### 3.2A Non-Visa Trust Verification

**Priority:** P1
**Applies to:** `/payment`, `/internet`, `/transport`, `/flights`, `/hotels`

The 5 non-visa modules must reach visa-level trust transparency for their key traveler-facing claims. They do not need to reuse the visa data structure, but they must expose the same minimum trust signals on detail pages so users can tell what is policy, what is a platform rule, and what is maintained practical guidance.

#### Minimum Definition

Every key maintained claim shown on a non-visa detail page must include:

- `sources` supporting `1..n` sources
- `lastVerified`
- `verificationScope`

`sources` must be specific enough to trace the claim. Acceptable source targets include a claim-relevant help page, notice, product-detail page, route page, API endpoint, or an identifiable internal maintenance record. A generic site homepage or unrelated root directory is not sufficient unless that root page is itself the exact cited source.

There are only 2 valid source presentation types:

- `url-backed source`: has a public URL and renders as a clickable link. It must resolve directly to the claim-relevant supporting page, notice, help article, route page, product page, or endpoint.
- `record-backed source`: has no public URL and renders as non-link text or an explicit internal-record reference. It must not be disguised as an external link, and it must never fall back to a homepage or root URL placeholder.

Live quote data is a separate case. It must expose `source attribution` plus `updatedAt`, and it must not be mislabeled as a manually verified claim.

#### Verification Scope Enum

`verificationScope` is a closed enum. Stored values and display labels are fixed:

| Stored value | Display label | Meaning | Examples |
|--------------|---------------|---------|----------|
| `official_policy` | `Official policy` | Government, regulator, or official operator policy | cash legal-tender rule, accommodation registration policy |
| `platform_rule` | `Platform rule` | Platform, operator, or product rule/feature claim | Alipay foreign-card support, 12306 foreign-passport booking flow, Trip.com passport handling |
| `maintained_practical_guidance` | `Maintained practical guidance` | Manual, traceable traveler guidance based on observed practice or repeated maintenance review | taxi payment tips, foreign-guest acceptance warning, top recommendation rationale |

#### Coverage by Module

| Module | Minimum trust-verification coverage |
|--------|------------------------------------|
| `Payment` | Alipay, WeChat Pay, cash, foreign-card acceptance, exchange-rate basis claim, live exchange-rate quote metadata |
| `Internet` | blocked services, working alternatives, eSIM comparison, top recommendation |
| `Transport` | 12306, metro, DiDi, taxi, domestic-flight booking |
| `Flights` | recommendation basis for each listed platform, foreign-passport suitability |
| `Hotels` | foreign-guest acceptance warning, recommendation basis for each listed platform |

#### Display Rules

- Homepage first-screen cards and homepage summary panels keep only verdicts, key conditions, and CTAs. Do not render full source blocks in homepage card bodies.
- Detail pages must show trust metadata next to the relevant claim. Maintained claims use `sources + lastVerified + verificationScope`. Live quotes use `sources + updatedAt`.
- Source attribution supports `1..n` sources per claim. A footer-only citation list is not sufficient.
- Claim-level mapping does not require a standalone boxed sub-card for every claim. When a section contains several repeated rows or platform items, use compact inline trust rows or a lightweight inset evidence pattern by default, as long as each trust row still maps clearly to the relevant claim.
- Use a heavier boxed trust block only when a section has one primary claim, one small group of tightly related claims, or a live quote widget that needs its own metadata treatment.
- `url-backed` sources render as clickable links and must resolve to the specific supporting page, notice, route page, product page, or endpoint behind the claim.
- `record-backed` sources render as non-link text or an explicit internal-record reference. Do not fabricate a URL for them, and do not fall back to a homepage or category root.
- Do not use a generic `Verified` badge or any black-box trust score in place of explicit trust metadata.
- Do not present maintained practical guidance as if it were official policy.
- When one section mixes official policy and real-world practice, show them as separate claims or separate trust rows.

#### Granularity Examples

- `Payment`: Alipay foreign-card support, cash legal-tender rule, foreign-card scene warning, and exchange-rate basis claim each need their own metadata row; the live exchange-rate quote uses separate quote metadata.
- `Internet`: a blocked-services list may share one maintained-guidance row if it is presented as one maintained list; the top eSIM recommendation needs its own separate metadata row.
- `Transport`: 12306 foreign-passport booking and taxi payment tips must not share one mixed trust row.
- `Flights`: each recommended platform row needs its own recommendation-basis metadata; a generic page-level block is insufficient, but each row may use a compact inline trust treatment instead of a full boxed block.
- `Hotels`: the official foreign-guest registration policy and the practical warning about individual properties must render as separate claims with separate metadata; platform recommendation rows may use compact trust rows rather than full repeated sub-cards.

#### Acceptance Criteria

- `Payment / Internet / Transport / Flights / Hotels` each have a clear trust-verification treatment on their detail pages
- Users can distinguish `Official policy`, `Platform rule`, and `Maintained practical guidance`
- Each key traveler-facing claim has a traceable source
- Source attribution resolves to a claim-specific supporting page, endpoint, or identifiable maintenance record; generic homepage links do not satisfy this requirement
- Maintained claims have `lastVerified`; live quotes have `updatedAt`
- Pages do not collapse unrelated claims into one generic trust block when separate claims are shown
- Pages do not create unnecessary boxed trust cards under every repeated item when a compact claim-level mapping is sufficient
- Homepage information density stays within the existing card constraints

---

### 3.3 Flights Panel

**Priority:** P1
**Type:** Platform navigation (no flight data)

#### Display

The Flights panel is a **platform entry guide**, not a data dashboard. It recommends 3 trusted booking platforms with brief descriptions:

```
┌─────────────────────────────────────────────┐
│  ✈️ Booking Flights to China                │
│                                             │
│  Google Flights    → Best for searching     │
│  Skyscanner        → Best for comparing     │
│  Trip.com          → Best for China routes   │
│                                             │
└─────────────────────────────────────────────┘
```

Each platform entry links directly to the platform's website.

#### Detail Page: `/flights`

Full guide covering:
- Which platform to use and when (comparison)
- Tips for finding cheap flights to China
- Direct flight routes from major countries
- Airline overview (major carriers vs budget)
- Airport arrival guide (immigration, customs)

#### Trust Verification Requirements

- Each recommended platform must explain why it is recommended and whether it is suitable for foreign-passport travelers
- Recommendation rationale should normally use `platform_rule` or `maintained_practical_guidance`; only use `official_policy` when the claim actually comes from an official authority
- Recommendation criteria and passport-suitability notes are maintained claims, so they must surface `sources + lastVerified + verificationScope`
- Recommendation criteria and passport-suitability notes may each cite `1..n` sources

**SEO Target Keywords:**
- `flights to china`
- `cheapest flights to china`
- `direct flights to china from [country]`

---

### 3.4 Hotels Panel

**Priority:** P1
**Type:** Platform navigation (no hotel data)

#### Display

The Hotels panel is a **platform entry guide** with a key warning about foreigner acceptance. It recommends 3 trusted booking platforms:

```
┌─────────────────────────────────────────────┐
│  🏨 Booking Hotels in China                 │
│                                             │
│  ⚠️ Not all hotels accept foreign guests    │
│                                             │
│  Booking.com       → Most popular globally  │
│  Agoda             → Often cheaper in Asia  │
│  Trip.com          → Best for China hotels   │
│                                             │
└─────────────────────────────────────────────┘
```

Each platform entry links directly to the platform's website.

#### Important Note

In policy, hotels should accept and register foreign guests. In practice, some properties still cannot or will not handle foreign-passport check-in. This warning must be prominently displayed in the panel — it is the most common accommodation issue for foreign tourists.

#### Detail Page: `/hotels`

Full guide covering:
- Which hotels accept foreign guests (and how to verify)
- Platform comparison (Booking.com vs Agoda vs Trip.com)
- Budget accommodation options (hostels, guesthouses)
- Airbnb status in China
- Hotel check-in process with foreign passport
- Tipping culture (not expected in China)

#### Trust Verification Requirements

- Separate official accommodation-registration policy from the practical warning that some properties still fail foreign-passport check-in
- Platform recommendation rationale and foreign-guest-acceptance warnings must each surface source attribution, `lastVerified`, and `verificationScope`
- Official policy, platform recommendation criteria, and maintained practical warnings may each cite `1..n` sources
- Never generalize a platform-level recommendation into a property-level guarantee

**SEO Target Keywords:**
- `hotels in china for foreigners`
- `can foreigners stay in any hotel in china`
- `best hotel booking app for china`

---

### 3.5 Payment Readiness Panel

**Priority:** P0

#### Data Points

| Field | Type | Example |
|-------|------|---------|
| Alipay (foreign cards) | Status | ✅ Working |
| Alipay supported cards | List | Visa ✅, Mastercard ✅, Amex ⚠️ |
| Alipay daily limit | Text | ¥5,000 |
| WeChat Pay (foreign cards) | Status | ✅ Working |
| WeChat Pay supported cards | List | Visa ✅, Mastercard ✅ |
| WeChat Pay daily limit | Text | ¥5,000 |
| Cash acceptance | Status | ✅ Widely accepted |
| Foreign credit cards (by scene) | Status list | Hotels ✅, Malls ✅, Convenience stores ⚠️, Street vendors ❌ |
| Live exchange rate | Number | 1 USD = ¥7.23 |
| Rate update time | Timestamp | Updated 5 min ago |

#### Data Sources and Trust Verification

- Exchange-rate quote: Free API (ExchangeRate-API or similar)
- Live exchange-rate quote metadata must show `sources + updatedAt`; this is dynamic quote metadata, not a maintained-claim trust row
- Exchange-rate basis claim, if shown in copy such as "reference rate used for examples" or "USD baseline used in comparisons", must show `sources + lastVerified + verificationScope`
- Payment status: Manual maintenance with source attribution, `lastVerified`, and `verificationScope`
- Card support: Manual maintenance with source attribution, `lastVerified`, and `verificationScope`
- Cash guidance must separate the official RMB acceptance rule from practical merchant-acceptance patterns
- Do not present scene-based manual guidance as if it were an official platform or bank policy

#### Detail Page: `/payment`

Full guide covering:
- How to set up Alipay as a foreigner (step-by-step with screenshots)
- How to set up WeChat Pay as a foreigner
- Where cash is still needed
- ATM withdrawal tips
- Common payment scenarios and solutions

#### Trust Verification Requirements

- Alipay, WeChat Pay, cash, foreign-card acceptance, and exchange-rate basis claim each need an explicit maintained-claim trust-verification treatment
- The live exchange-rate quote is a dynamic quote and uses `sources + updatedAt`, not `lastVerified`
- When a section combines official policy and traveler practice, show them as separate trust rows instead of one blended claim

**SEO Target Keywords:**
- `can foreigners use alipay`
- `how to pay in china as a tourist`
- `china payment methods for foreigners`

---

### 3.6 Internet Access Panel

**Priority:** P1

#### Data Points

| Field | Type | Example |
|-------|------|---------|
| Blocked services | Status list | Google ❌, WhatsApp ❌, Instagram ❌, YouTube ❌, ChatGPT ❌ |
| Working alternatives | Status list | Baidu Maps ✅, Amap ✅, DiDi ✅ |
| eSIM comparison table | Table | Provider / Data / Duration / Price / Rating |
| Top recommendation | Highlight card | "Best Value: Airalo 5GB/7d — $11" |

#### eSIM Comparison Table

| Provider | Data | Duration | Price | Affiliate |
|----------|------|----------|-------|-----------|
| Airalo | 5GB | 7 days | $11 | ✅ Yes |
| Holafly | Unlimited | 5 days | $19 | ✅ Yes |
| Nomad | 3GB | 7 days | $8 | ✅ Yes |

- All prices link to affiliate URLs
- eSIM data should be manually maintained (update monthly)

#### Important Note

Do NOT include VPN recommendations. Instead, frame the solution as:
- "With a roaming eSIM, you can access all your apps normally without any extra setup"
- This avoids legal risk and naturally drives eSIM affiliate conversions

#### Detail Page: `/internet`

Full guide covering:
- What's blocked and what's not
- Why eSIM roaming solves the problem
- eSIM setup guide (step-by-step)
- Essential China apps every tourist should download
- Offline tips (downloading maps, translation packs)

#### Trust Verification Requirements

- Blocked-services, working-alternatives, eSIM comparison, and top-recommendation claims are maintained claims, so they must surface `sources + lastVerified + verificationScope`
- Blocked-services and working-alternatives claims are normally `maintained_practical_guidance` unless backed by an official operator or platform announcement
- eSIM comparison rows normally use `platform_rule`; the top recommendation normally uses `maintained_practical_guidance`
- Do not imply that a manually maintained recommendation is an official telecom guarantee

**SEO Target Keywords:**
- `internet in china for tourists`
- `best esim for china`
- `what apps are blocked in china`

---

### 3.7 Transport Status Panel

**Priority:** P1

#### Data Points

| Field | Type | Example |
|-------|------|---------|
| High-speed rail (foreign passport booking) | Status | ✅ Available via 12306 or Trip.com |
| Metro (foreign card support) | Status | ✅ Major cities support Alipay QR |
| DiDi (foreigner support) | Status | ✅ English interface available |
| Taxi (hailing tips) | Status + text | ⚠️ Cash or Alipay only |
| Domestic flights (foreign passport) | Status | ✅ Bookable via Trip.com |

#### Detail Page: `/transport`

Full guide covering:
- How to book high-speed rail as a foreigner
- City metro guides (Beijing, Shanghai, Guangzhou, etc.)
- Using DiDi (Chinese Uber)
- Airport transportation options
- Practical tips for getting around

#### Trust Verification Requirements

- 12306, metro, DiDi, taxi, and domestic-flight-booking claims must each expose source attribution, `lastVerified`, and `verificationScope`
- Separate operator or platform feature claims from maintained practical tips such as payment friction or onboarding workarounds
- Do not collapse city-level variability into an unlabeled nationwide rule

**SEO Target Keywords:**
- `china high speed rail foreigner`
- `how to use metro in china`
- `didi app china foreigner`

---

### 3.8 Live Updates Feed

**Priority:** P2

#### Behavior

- Chronological feed of policy changes and travel-relevant updates
- Each entry has: date, title, category tag, brief description
- Categories: Visa, Payment, Internet, Transport
- Show a compact homepage slice of 3–5 recent items drawn from the last 30 days, with the full archive on `/updates`

#### Examples

```
2026-03-01 [Visa]
China extends visa-free policy to 2027 for 38 countries

2026-02-20 [Payment]
Alipay increases daily limit for foreign cards to ¥10,000

2026-02-10 [Transport]
12306 app adds English language support
```

#### Data Source

Manual curation from official Chinese government announcements and verified news sources.

---

### 3.9 Homepage SEO Navigation Block

**Priority:** P2
**Position:** Homepage below the fold, after `Live Updates Feed` and before footer

#### Behavior

- Add one static, crawlable navigation block for search and browse entry points
- Keep homepage first-screen unchanged: headline, country detector, visa summary, payment, internet
- Combine passport-country entry links and core guide links inside the same module
- Keep the module compact and structured; do not turn it into a mini sitemap or article section

#### Content Budget

- 1 H2 only
- 1 short support paragraph (maximum 2 sentences)
- 6-10 priority country links plus one link to `/visa`
- 5-6 core guide links for already-live planning routes

#### Rules

- Country links must be ordinary HTML links to `/visa/{iso-alpha-2-lowercase}`
- Core guide links must point only to existing routes
- The block must not duplicate the country detector's personalized logic
- The block must stay visibly secondary to the homepage first-screen

---

## 4. Status Indicator System

All panels use a unified status system:

| Indicator | Meaning | Usage |
|-----------|---------|-------|
| ✅ / 🟢 Green | Working / Available / No issues | Default positive state |
| ⚠️ / 🟡 Yellow | Limited / Restrictions apply / Needs action | Partial availability |
| ❌ / 🔴 Red | Not available / Blocked / Not supported | Negative state |
| 🕐 / ⚪ Gray | Unconfirmed / Pending update | Data not yet verified |

Each status indicator is clickable and leads to a detailed explanation.

---

## 5. Monetization

### 5.1 Affiliate Revenue Streams

| Category | Partners | Commission | Integration Point |
|----------|----------|------------|-------------------|
| eSIM | Airalo, Holafly | 10–20% | Internet panel |
| Activities | GetYourGuide, Viator | 6–10% | Detail pages, seasonal recommendations |
| Travel Insurance | World Nomads | ~10% | Country detector result, entry detail pages |

### 5.2 Affiliate Integration Rules

- Affiliate links must feel like natural recommendations, not ads
- Always provide genuine comparisons (don't only show affiliate partners)
- Clearly mark sponsored/affiliate content where required by law
- Localize affiliate links based on user's detected country (USD for US, EUR for EU, etc.)

---

## 6. Content & SEO Strategy

### 6.1 Page Structure for SEO

Each dashboard panel has a corresponding detail page:

| Dashboard Panel | Detail Page | Target Keywords |
|----------------|-------------|-----------------|
| Visa Hub | `/visa` | china visa guides, china entry guide by passport |
| Entry Status | `/visa/:country-slug` | china visa [country] |
| Flights | `/flights` | flights to china, cheap flights china |
| Hotels | `/hotels` | hotels china foreigners, hotel booking china |
| Payment | `/payment` | alipay foreigners, pay in china |
| Internet | `/internet` | esim china, internet china |
| Transport | `/transport` | china train foreigner |
| Updates | `/updates` | china travel policy update |

### 6.2 Content Depth

Detail pages should contain:
- Enough structured sections to answer the user's decision questions clearly; no fixed word-count target
- Visible trust verification metadata for the page's key traveler-facing claims: `1..n` sources plus `lastVerified` and `verificationScope` for maintained claims, or `updatedAt` for live quotes
- Step-by-step guides with visual aids
- FAQ sections (for featured snippets)
- Internal links between related pages
- Naturally embedded affiliate links

URL note:
- `/visa/:country-slug` is implemented as lowercase ISO alpha-2, e.g. `/visa/us`, `/visa/gb`

---

## 7. Traffic Strategy

### 7.1 Primary: YouTube Shorts

- Short-form video content around "information gap" topics
- Content types: travel tips, culture shock, things to know, app guides
- Video structure: Hook → Information → CTA (link in bio)
- Goal: Build brand awareness and drive traffic to the dashboard

### 7.2 Secondary: TikTok

- Repurpose YouTube Shorts content
- Focus on viral/culture shock content
- Drive traffic via bio link

### 7.3 Secondary: Pinterest

- Pin creation for each major topic (visa guides, payment guides, etc.)
- Pinterest SEO for travel-related searches
- Long-tail traffic source with compounding returns

---

## 8. Data Architecture

### 8.1 Data Categories

**Static Data (Manual Maintenance)**
- Visa policies per country
- Payment method status
- Blocked/available apps list
- Transport availability
- eSIM provider details and pricing
- Flight route information
- Hotel foreigner acceptance policies

**Dynamic Data (API-Driven)**
- Exchange rates (ExchangeRate-API, free tier)

**User-Generated Signals (Future)**
- Community-reported status updates
- "Is this still accurate?" feedback buttons

### 8.1A Trust Metadata Rule

- Visa and non-visa modules may use different internal storage shapes
- However, all key traveler-facing maintained claims in `Visa`, `Payment`, `Internet`, `Transport`, `Flights`, and `Hotels` must preserve traceable `sources`, `lastVerified`, and `verificationScope`
- `sources` supports `1..n` sources per claim
- `verificationScope` is a closed enum with exactly 3 stored values: `official_policy`, `platform_rule`, `maintained_practical_guidance`
- Dynamic live quotes may use `updatedAt` instead of `lastVerified` when they are not maintained claims
- Derived recommendations such as "best platform" or "top recommendation" must not be stored as unsupported raw facts; the factual basis must remain traceable

### 8.2 Data Update Frequency

| Data Type | Update Frequency | Method |
|-----------|-----------------|--------|
| Visa policies | On policy change (monthly check) | Manual |
| Payment status | Monthly | Manual |
| App block status | Quarterly | Manual |
| eSIM prices | Monthly | Manual |
| Exchange rates | Real-time | API |
| Transport status | On disruption | Manual |
| Flight routes | Quarterly | Manual |
| Hotel policies | Monthly | Manual |
| Live updates feed | As events occur | Manual |

---

## 9. Technical Requirements

### 9.1 Performance

- First Contentful Paint < 1.5s
- Time to Interactive < 3s
- Lighthouse score > 90
- Core Web Vitals: all green

### 9.2 SEO

- Server-side rendering or static generation for all pages
- Proper meta tags, Open Graph, and structured data (JSON-LD)
- Sitemap and robots.txt
- English-first for launch; future multi-language support must not force speculative architecture into the current MVP

### 9.3 Analytics

- Page views and unique visitors per page
- Country distribution of visitors
- Affiliate link click tracking
- Country selector usage patterns

### 9.4 Deployment

- Platform: Next.js + OpenNext + Cloudflare
- CDN: Included with platform
- Domain: chinatravelstatus.com (or similar)

---

## 10. MVP Scope

This section defines scope buckets and phase boundaries for the product.
For current delivery status and completed implementation milestones, use `tasks/todo.md` as the execution tracker.

### Phase 1 — MVP (Launch)

- [x] Country detector with IP-based geo detection + seasonal hints
- [x] Entry Status panel + `/visa/:country` pages (top 30 countries)
- [x] Payment Readiness panel + `/payment` detail page
- [x] Internet Access panel + `/internet` detail page + eSIM comparison
- [x] Basic responsive design (mobile-first)
- [x] Affiliate links for eSIM (Airalo)
- [x] Exchange rate API integration

### Phase 2 — Expansion

- [ ] Flights panel + `/flights` detail page
- [ ] Hotels panel + `/hotels` detail page
- [ ] Transport Status panel + `/transport` detail page
- [ ] Live Updates feed + `/updates` archive
- [ ] Global shell alignment: shared header/footer with trust-oriented footer content
- [ ] Non-visa trust verification across `Payment`, `Internet`, `Transport`, `Flights`, and `Hotels`: `sources` + `lastVerified` + `verificationScope` for maintained claims, plus `updatedAt` for live quotes on detail pages
- [ ] All countries visa data (~200 countries) with minimum per-country completeness: deterministic verdict, deterministic best method, source attribution, lastVerified, and category-appropriate detail-page coverage
- [ ] Activities affiliate integration (GetYourGuide)
- [ ] Travel insurance affiliate integration (World Nomads)

### Phase 3 — Growth

- [ ] Community feedback system ("Is this still accurate?")
- [ ] Email newsletter for policy updates
- [ ] Multi-language support (Japanese, Korean, etc.)
- [ ] City-specific guides
- [ ] Trip planning checklist generator
- [ ] `/china-travel-guide` SEO aggregation page

---

## 11. Success Metrics

### Launch (Month 1–3)

- Site live with all MVP features
- 20+ country visa pages indexed by Google
- First affiliate conversions

### Growth (Month 3–6)

- 10,000+ monthly unique visitors
- $500+/month affiliate revenue
- 50+ YouTube Shorts published

### Scale (Month 6–12)

- 50,000+ monthly unique visitors
- $2,000+/month affiliate revenue
- Top 3 Google ranking for "china travel guide for foreigners"

---

## 12. Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Visa policy changes frequently | Data becomes outdated | Monthly review cycle + Live Updates feed |
| Low initial traffic | No affiliate revenue | Focus on YouTube Shorts for traffic acquisition |
| Affiliate program changes terms | Revenue disruption | Diversify across 3+ affiliate partners |
| Competitor copies the format | Reduced differentiation | Build brand via content channels (YouTube) |
| China blocks the website | Lose China-based traffic | Target audience is outside China (pre-trip planning) |

---

## Appendix A: Country Detector — Supported Countries (MVP)

Top 30 countries by China inbound tourism volume:

This appendix is an illustrative launch cohort for MVP prioritization, not the authoritative policy dataset.

1. United States
2. United Kingdom
3. Japan
4. South Korea
5. Germany
6. France
7. Australia
8. Canada
9. Thailand
10. Singapore
11. Malaysia
12. Indonesia
13. Philippines
14. India
15. Russia
16. Italy
17. Spain
18. Netherlands
19. Switzerland
20. Sweden
21. New Zealand
22. Brazil
23. Mexico
24. UAE
25. Saudi Arabia
26. South Africa
27. Turkey
28. Poland
29. Ireland
30. Austria
