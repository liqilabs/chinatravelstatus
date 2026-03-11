# Visa Data Schema & Decision Rules

> This document defines the data structure, decision logic, and validation expectations for the Visa module.

**Version:** 1.2
**Date:** 2026-03-11
**Status:** Draft

---

## 1. Country Visa Data Schema

Each country is stored as a single data record. This schema covers all 4 visa categories.

### TypeScript Type Definition

```typescript
interface CountryVisaData {
  // ── Identity ──
  code: string                    // ISO 3166-1 alpha-2, e.g. "US"
  name: string                    // English name, e.g. "United States"
  emoji: string                   // Flag emoji, e.g. "🇺🇸"

  // ── Visa-Free Status ──
  visaFree: {
    eligible: boolean
    type: "unilateral" | "bilateral" | null  // null if not eligible
    maxStay: number | null         // days, e.g. 30
    policyStart: string | null     // ISO date, e.g. "2024-11-30"
    policyEnd: string | null       // ISO date, null if permanent (bilateral)
    purposes: string[]             // e.g. ["tourism", "business", "family_visit", "transit"]
    passportValidity: number       // months required, e.g. 6
    stayLimitNote: string | null   // optional note, e.g. "90 days within every 180-day period"
  }

  // ── Transit Visa-Free ──
  transitVisaFree: {
    eligible: boolean
    maxStay: number | null         // hours, e.g. 240
    requiresThirdCountry: boolean  // must have onward ticket to third country
    samplePorts: string[]          // representative port cities, e.g. ["Beijing", "Shanghai"]
    totalPorts: number | null      // official total count, e.g. 65
    regions: number | null         // number of provinces, e.g. 24
    passportValidity: number       // months required, e.g. 3
  }

  // ── Regular Visa ──
  regularVisa: {
    available: boolean             // whether regular visa application is possible (fact, not recommendation)
    processingDays: [number, number] | null  // range, e.g. [4, 7]
    passportValidity: number       // months required, e.g. 6
    availableTypes: VisaType[]
  }

  // ── Metadata ──
  sources: {                       // array of authoritative sources
    authority: string              // e.g. "Chinese Ministry of Foreign Affairs"
    url?: string                   // e.g. "https://en.nia.gov.cn/..."
  }[]
  lastVerified: string             // ISO date, e.g. "2026-03-01"
  notes: string | null             // country-specific edge cases
}

interface VisaType {
  code: string                     // "L", "M", "F", "S"
  name: string                     // "Tourist", "Business", "Exchange", "Family Visit"
  description: string
}

// ── Seasonal data (embedded in country detector, not visa schema) ──
interface SeasonalHint {
  hemisphere: "northern" | "southern"
  bestMonths: string               // e.g. "Mar–May, Sep–Nov"
  seasonalNote: string | null      // e.g. "China's winter (Dec–Feb) is opposite to your summer"
}
```

### JSON Example (Single Country)

```json
{
  "code": "US",
  "name": "United States",
  "emoji": "🇺🇸",
  "visaFree": {
    "eligible": false,
    "type": null,
    "maxStay": null,
    "policyStart": null,
    "policyEnd": null,
    "purposes": [],
    "passportValidity": 6,
    "stayLimitNote": null
  },
  "transitVisaFree": {
    "eligible": true,
    "maxStay": 240,
    "requiresThirdCountry": true,
    "samplePorts": ["Beijing", "Shanghai", "Guangzhou", "Shenzhen", "Chengdu", "Xi'an", "Kunming", "Xiamen", "Qingdao", "Wuhan"],
    "totalPorts": 65,
    "regions": 24,
    "passportValidity": 3
  },
  "regularVisa": {
    "available": true,
    "processingDays": null,
    "passportValidity": 6,
    "availableTypes": [
      { "code": "L", "name": "Tourist", "description": "For tourism purposes" },
      { "code": "M", "name": "Business", "description": "For business activities" }
    ]
  },
  "sources": [
    {
      "authority": "National Immigration Administration",
      "url": "https://en.nia.gov.cn/n147418/n147463/c183412/content.html"
    },
    {
      "authority": "China Consular Service visa application guidance",
      "url": "https://cs.mfa.gov.cn/wgrlh/lhqz/"
    }
  ],
  "lastVerified": "2026-03-11",
  "notes": "No current unilateral or bilateral visa-free policy for ordinary passport holders; 240-hour transit is the simplified option."
}
```

`samplePorts` is representative, not exhaustive. Use `totalPorts` as the authoritative count.

---

## 2. Decision Rules Engine

### 2.1 Entry Difficulty

```typescript
function getEntryDifficulty(country: CountryVisaData): "Easy" | "Medium" | "Hard" {
  if (country.visaFree.eligible) {
    return "Easy"
  }
  if (country.transitVisaFree.eligible) {
    return "Medium"
  }
  return "Hard"
}
```

### 2.2 Best Entry Method

```typescript
interface EntryRecommendation {
  method: string           // Human-readable method name
  description: string      // One-line action instruction
  detail: string           // Additional context
  priority: 1 | 2 | 3 | 4
}

function getBestEntryMethod(country: CountryVisaData): EntryRecommendation {
  // Priority 1: Unilateral 30-day visa-free
  if (country.visaFree.eligible && country.visaFree.type === "unilateral") {
    return {
      method: "30-day visa-free entry",
      description: `Use ${country.visaFree.maxStay}-day visa-free entry.`,
      detail: "No visa application needed.",
      priority: 1
    }
  }

  // Priority 2: Bilateral mutual visa-free
  if (country.visaFree.eligible && country.visaFree.type === "bilateral") {
    return {
      method: "Mutual visa-free entry",
      description: `Use ${country.visaFree.maxStay}-day mutual visa-free entry.`,
      detail: "No visa application needed. Permanent agreement.",
      priority: 2
    }
  }

  // Priority 3: 240-hour transit visa-free
  if (country.transitVisaFree.eligible) {
    return {
      method: "240-hour transit visa-free",
      description: `Use 240-hour transit visa-free via major cities.`,
      detail: "Requires onward ticket to a third country.",
      priority: 3
    }
  }

  // Priority 4: Regular visa
  const days = country.regularVisa.processingDays
  return {
    method: "L visa application",
    description: "Apply for L visa (tourist) at Chinese embassy.",
    detail: days ? `Processing time: ${days[0]}–${days[1]} business days.` : "Contact embassy for processing time.",
    priority: 4
  }
}
```

Rule note:
- `regularVisa.available` is the fact field.
- Because the product currently has no trip-purpose input, Priority 4 defaults to an `L` visa recommendation for homepage/detail-page summaries.
- Other regular-visa types remain factual options in `availableTypes` and belong in detail-page content, not in per-country recommendation fields.

### 2.3 Dashboard Decision Output

```typescript
interface DashboardOutput {
  headline: string          // "Can you visit China?"
  verdict: string           // "🇺🇸 United States → ✅ Yes, visa-free (30 days)"
  difficulty: "Easy" | "Medium" | "Hard"
  bestMethod: EntryRecommendation
  policyInfo: {
    type: string
    validUntil: string | null
    passportValidity: string
  }
  alternatives: string[]    // Other available options for detail/trust layers, not required in homepage card rendering
  sources: { authority: string; url?: string }[]  // carried for downstream trust/detail usage
  lastVerified: string      // carried for downstream trust/detail usage
}

function generateDashboard(country: CountryVisaData): DashboardOutput {
  const difficulty = getEntryDifficulty(country)
  const bestMethod = getBestEntryMethod(country)

  // Build verdict string
  let verdict: string
  let statusIcon: string

  if (difficulty === "Easy") {
    statusIcon = "✅"
    verdict = `${country.emoji} ${country.name} → ${statusIcon} Yes, visa-free (${country.visaFree.maxStay} days)`
  } else if (difficulty === "Medium") {
    statusIcon = "⚠️"
    verdict = `${country.emoji} ${country.name} → ${statusIcon} Transit visa-free only (${country.transitVisaFree.maxStay}h)`
  } else {
    statusIcon = "❌"
    verdict = `${country.emoji} ${country.name} → ${statusIcon} Visa required`
  }

  // Derive passport validity from best method (not hardcoded to visaFree)
  let passportMonths: number
  if (bestMethod.priority <= 2) {
    passportMonths = country.visaFree.passportValidity
  } else if (bestMethod.priority === 3) {
    passportMonths = country.transitVisaFree.passportValidity
  } else {
    passportMonths = country.regularVisa.passportValidity
  }

  // Build alternatives
  const alternatives: string[] = []
  if (bestMethod.priority !== 1 && country.visaFree.eligible && country.visaFree.type === "unilateral") {
    alternatives.push("30-day visa-free entry available")
  }
  if (bestMethod.priority !== 2 && country.visaFree.eligible && country.visaFree.type === "bilateral") {
    alternatives.push("Mutual visa-free entry available")
  }
  if (bestMethod.priority !== 3 && country.transitVisaFree.eligible) {
    alternatives.push(`240-hour transit visa-free (at ${country.transitVisaFree.totalPorts}+ ports)`)
  }

  return {
    headline: "Can you visit China?",
    verdict,
    difficulty,
    bestMethod,
    policyInfo: {
      type: bestMethod.method,
      validUntil: country.visaFree.policyEnd,
      passportValidity: `${passportMonths}+ months required`
    },
    alternatives,
    sources: country.sources,
    lastVerified: country.lastVerified
  }
}
```

---

## 3. Validation Expectations

Validation should happen at three levels:

1. Representative sample matrix for the main policy categories and edge cases
2. Invariant checks that protect rule determinism and schema boundaries
3. All-supported-country regression whenever the supported dataset expands or decision rules change

The 10-country matrix below is the minimum representative sample, not the full validation obligation.

### 3.1 Representative Sample Matrix (10 Countries)

### Test Matrix

| # | Country | Visa-Free | Transit | Expected Difficulty | Expected Best Method | Priority |
|---|---------|-----------|---------|--------------------|--------------------|----------|
| 1 | 🇺🇸 United States | ❌ | ✅ 240h | Medium | 240h transit | P3 |
| 2 | 🇬🇧 United Kingdom | ✅ Unilateral 30d | ✅ 240h | Easy | 30-day visa-free | P1 |
| 3 | 🇸🇬 Singapore | ✅ Bilateral 30d | ✅ 240h | Easy | Mutual visa-free | P2 |
| 4 | 🇹🇭 Thailand | ✅ Bilateral 30d | ❌ | Easy | Mutual visa-free | P2 |
| 5 | 🇲🇽 Mexico | ❌ | ✅ 240h | Medium | 240h transit | P3 |
| 6 | 🇮🇩 Indonesia | ❌ | ✅ 240h | Medium | 240h transit | P3 |
| 7 | 🇦🇺 Australia | ✅ Unilateral 30d | ✅ 240h | Easy | 30-day visa-free | P1 |
| 8 | 🇮🇳 India | ❌ | ❌ | Hard | L visa application | P4 |
| 9 | 🇳🇬 Nigeria | ❌ | ❌ | Hard | L visa application | P4 |
| 10 | 🇯🇵 Japan | ✅ Unilateral 30d | ✅ 240h | Easy | 30-day visa-free | P1 |

### 3.2 Expected Homepage/Dashboard Card Outputs

#### 1. United States (P3 — Transit Only)

```
Can you visit China?
🇺🇸 United States → ⚠️ Transit visa-free only (240h)
Entry difficulty: Medium

── Best Entry Method ──
Use 240-hour transit visa-free via major cities.
Requires onward ticket to a third country.

Policy: 240-hour transit visa-free
Passport validity: 3+ months required
[View full guide →]
```

#### 3. Singapore (P2 — Bilateral Mutual)

```
Can you visit China?
🇸🇬 Singapore → ✅ Yes, visa-free (30 days)
Entry difficulty: Easy

── Best Entry Method ──
Use 30-day mutual visa-free entry.
No visa application needed. Permanent agreement.

Policy: Bilateral mutual visa-free
Valid until: Permanent
Passport validity: 6+ months required
[View full guide →]
```

#### 5. Mexico (P3 — Transit Only)

```
Can you visit China?
🇲🇽 Mexico → ⚠️ Transit visa-free only (240h)
Entry difficulty: Medium

── Best Entry Method ──
Use 240-hour transit visa-free via major cities.
Requires onward ticket to a third country.

Policy: 240-hour transit visa-free
Passport validity: 3+ months required
[View full guide →]
```

#### 8. India (P4 — Visa Required)

```
Can you visit China?
🇮🇳 India → ❌ Visa required
Entry difficulty: Hard

── Best Entry Method ──
Apply for L visa (tourist) at Chinese embassy.
Processing time: 4–7 business days.
[View full guide →]
```

### 3.3 Validation Checklist

For each sample country, verify:

- [ ] Entry difficulty matches the rule (Easy/Medium/Hard)
- [ ] Best Entry Method follows priority order (P1 > P2 > P3 > P4)
- [ ] Only one "Best" method is shown
- [ ] Alternatives list excludes the chosen best method
- [ ] Policy validity shows "Permanent" for bilateral, date for unilateral, null for visa-required
- [ ] Passport validity is derived from best method (6mo for visa-free, 3mo for transit, 6mo for regular)
- [ ] Sources array is populated with at least one entry
- [ ] Last verified date is present
- [ ] Homepage-card examples do not require Layer 3 content such as sources, document lists, or alternatives
- [ ] Every supported country record can generate a deterministic decision output without special-case UI copy

### 3.4 All-Supported-Country Regression Expectations

Whenever the supported-country dataset grows or decision rules change:

- Re-run regression tests across every supported country record, not just the sample matrix
- Verify each supported country has:
  - a deterministic difficulty
  - a deterministic best method
  - at least one authoritative source
  - a `lastVerified` value
  - sufficient data for its category-appropriate detail-page sections
- Reject changes that require hiding missing logic inside UI copy to make incomplete data appear complete

### 3.5 Edge Case Validation

The system must handle incomplete or null data gracefully. Test with these cases:

#### Edge Case 1: `policyEnd = null` (Bilateral — permanent policy)

```json
{
  "code": "SG",
  "visaFree": { "eligible": true, "type": "bilateral", "policyEnd": null }
}
```

Expected: Display "Valid until: Permanent" — not "Valid until: null" or empty.

#### Edge Case 2: `processingDays = null` (Visa required, processing time unknown)

```json
{
  "code": "NG",
  "regularVisa": { "available": true, "processingDays": null }
}
```

Expected: Display "Contact embassy for processing time." — not crash or show "null–null days".

#### Edge Case 3: `samplePorts = []` (Transit eligible but no example ports listed yet)

```json
{
  "code": "UA",
  "transitVisaFree": { "eligible": true, "samplePorts": [], "totalPorts": 65 }
}
```

Expected: Display "Available at 65 ports across 24 provinces" (use default count) — not "at 0+ ports".

---

## 4. Logical Data Responsibilities

Keep the visa module responsibilities separated logically, regardless of the exact file layout:

- Country visa dataset: raw country records and source attribution
- Decision rules module: entry difficulty + best method logic
- Schema/types module: shared data shapes and invariants
- Maintenance guide: update process and verification expectations

### Maintenance Rules

- The country visa dataset is the logical source of truth for raw visa facts
- Every update must include updating the `lastVerified` date
- Changes to visa-free country lists must reference an official source URL in `sources` array
- Monthly review: check all `lastVerified` dates older than 60 days
- Any change to decision rules requires re-running the representative sample matrix and the all-supported-country regression checks
