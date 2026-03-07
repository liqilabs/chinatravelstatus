import type { CountryVisaData } from "./types";

// ── Transit visa-free ports (shared across eligible countries) ──
// Schema example lists 10 major ports; we include the most commonly referenced ones.

const transitPorts = [
  "Beijing",
  "Shanghai",
  "Guangzhou",
  "Shenzhen",
  "Chengdu",
  "Xi'an",
  "Kunming",
  "Xiamen",
  "Qingdao",
  "Wuhan",
];

// ── US: Easy (unilateral visa-free 30 days) ──

const us: CountryVisaData = {
  code: "US",
  name: "United States",
  emoji: "\u{1F1FA}\u{1F1F8}",
  visaFree: {
    eligible: true,
    type: "unilateral",
    maxStay: 30,
    policyStart: "2024-11-30",
    policyEnd: "2026-12-31",
    purposes: ["tourism", "business", "family_visit", "exchange", "transit"],
    passportValidity: 6,
  },
  transitVisaFree: {
    eligible: true,
    maxStay: 240,
    requiresThirdCountry: true,
    ports: transitPorts,
    regions: 24,
    passportValidity: 3,
  },
  regularVisa: {
    available: true,
    recommendedType: null,
    processingDays: null,
    passportValidity: 6,
    availableTypes: [
      { code: "L", name: "Tourist", description: "For tourism purposes" },
      { code: "M", name: "Business", description: "For business activities" },
    ],
  },
  sources: [
    {
      authority: "National Immigration Administration of China",
      url: "https://www.nia.gov.cn/n897453/c1724802/content.html",
    },
    {
      authority: "U.S. Department of State",
      url: "https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/China.html",
    },
  ],
  lastVerified: "2026-03-01",
  notes: "Added to unilateral visa-free list in November 2024",
};

// ── Mexico: Medium (transit visa-free only) ──

const mx: CountryVisaData = {
  code: "MX",
  name: "Mexico",
  emoji: "\u{1F1F2}\u{1F1FD}",
  visaFree: {
    eligible: false,
    type: null,
    maxStay: null,
    policyStart: null,
    policyEnd: null,
    purposes: [],
    passportValidity: 6,
  },
  transitVisaFree: {
    eligible: true,
    maxStay: 240,
    requiresThirdCountry: true,
    ports: transitPorts,
    regions: 24,
    passportValidity: 3,
  },
  regularVisa: {
    available: true,
    recommendedType: "L",
    processingDays: [5, 10],
    passportValidity: 6,
    availableTypes: [
      { code: "L", name: "Tourist", description: "For tourism purposes" },
      { code: "M", name: "Business", description: "For business activities" },
      { code: "F", name: "Exchange", description: "For exchange visits" },
    ],
  },
  sources: [
    {
      authority: "National Immigration Administration of China",
      url: "https://www.nia.gov.cn/n897453/c1724802/content.html",
    },
    {
      authority: "Chinese Embassy in Mexico",
      url: "https://www.mfa.gov.cn/web/ziliao_674904/tytj_674911/",
    },
  ],
  lastVerified: "2026-03-01",
  notes: null,
};

// ── Nigeria: Hard (regular visa only) ──

const ng: CountryVisaData = {
  code: "NG",
  name: "Nigeria",
  emoji: "\u{1F1F3}\u{1F1EC}",
  visaFree: {
    eligible: false,
    type: null,
    maxStay: null,
    policyStart: null,
    policyEnd: null,
    purposes: [],
    passportValidity: 6,
  },
  transitVisaFree: {
    eligible: false,
    maxStay: null,
    requiresThirdCountry: false,
    ports: [],
    regions: null,
    passportValidity: 6,
  },
  regularVisa: {
    available: true,
    recommendedType: "L",
    processingDays: [5, 15],
    passportValidity: 6,
    availableTypes: [
      { code: "L", name: "Tourist", description: "For tourism purposes" },
      { code: "M", name: "Business", description: "For business activities" },
      { code: "F", name: "Exchange", description: "For exchange visits" },
    ],
  },
  sources: [
    {
      authority: "National Immigration Administration of China",
      url: "https://www.nia.gov.cn/n897453/c1724802/content.html",
    },
    {
      authority: "Chinese Embassy in Nigeria",
      url: "https://www.mfa.gov.cn/web/ziliao_674904/tytj_674911/",
    },
  ],
  lastVerified: "2026-03-01",
  notes: null,
};

// ── Exports ──

export const countries: Record<string, CountryVisaData> = {
  us,
  mx,
  ng,
};

export const countryList: { code: string; name: string; emoji: string }[] = [
  { code: "US", name: us.name, emoji: us.emoji },
  { code: "MX", name: mx.name, emoji: mx.emoji },
  { code: "NG", name: ng.name, emoji: ng.emoji },
];

/** Convert any country code format to the lowercase key used for record lookup */
export function normalizeCountryCode(code: string): string {
  return code.toLowerCase();
}
