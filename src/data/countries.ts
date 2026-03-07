import type { CountryVisaData } from "./types";

// ── Transit visa-free ports (shared across eligible countries) ──

const transitPorts = [
  "Beijing",
  "Tianjin",
  "Shanghai",
  "Guangzhou",
  "Shenzhen",
  "Chengdu",
  "Kunming",
  "Xiamen",
  "Wuhan",
  "Qingdao",
  "Nanjing",
  "Shenyang",
  "Dalian",
  "Xi'an",
  "Hangzhou",
  "Guilin",
  "Harbin",
  "Changsha",
  "Nanning",
  "Chongqing",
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
    policyEnd: "2025-12-31",
    purposes: ["tourism", "business", "family visit", "transit"],
    passportValidity: 6,
  },
  transitVisaFree: {
    eligible: true,
    maxStay: 240,
    requiresThirdCountry: true,
    ports: transitPorts,
    regions: 3,
    passportValidity: 6,
  },
  regularVisa: {
    available: true,
    recommendedType: "L",
    processingDays: [4, 7],
    passportValidity: 6,
    availableTypes: ["L", "M", "F", "S", "X1", "X2", "Z", "Q1", "Q2"],
  },
  sources: [
    {
      authority: "National Immigration Administration of China",
      url: "https://www.nia.gov.cn",
    },
  ],
  lastVerified: "2026-03-01",
  notes: "Added to unilateral visa-free list in November 2024. Policy extended to 2025-12-31.",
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
    regions: 3,
    passportValidity: 6,
  },
  regularVisa: {
    available: true,
    recommendedType: "L",
    processingDays: [5, 10],
    passportValidity: 6,
    availableTypes: ["L", "M", "F"],
  },
  sources: [
    {
      authority: "National Immigration Administration of China",
      url: "https://www.nia.gov.cn",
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
    availableTypes: ["L", "M", "F"],
  },
  sources: [
    {
      authority: "National Immigration Administration of China",
      url: "https://www.nia.gov.cn",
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
  { code: us.code, name: us.name, emoji: us.emoji },
  { code: mx.code, name: mx.name, emoji: mx.emoji },
  { code: ng.code, name: ng.name, emoji: ng.emoji },
];
