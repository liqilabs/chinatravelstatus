// ── Visa Types ──
// Matches frozen schema: each visa type is an object with code, name, description.

export interface VisaType {
  code: string; // "L", "M", "F", "S", etc.
  name: string; // "Tourist", "Business", etc.
  description: string;
}

// String-literal type for recommendedType field (kept separate for brevity)
export type VisaTypeCode = "L" | "M" | "F" | "S" | "X1" | "X2" | "Z" | "Q1" | "Q2" | "R";

// ── Entry Difficulty ──

export type EntryDifficulty = "easy" | "medium" | "hard";

// ── Entry Method Priority ──
// P1: unilateral visa-free 30d
// P2: bilateral mutual visa-free
// P3: 240h transit visa-free
// P4: regular visa

export type EntryMethodPriority = 1 | 2 | 3 | 4;

// ── Country Visa Data ──

export interface CountryVisaData {
  /** ISO 3166-1 alpha-2 code in UPPERCASE (e.g. "US", "MX", "NG").
   *  Internal record keys use lowercase for convenience,
   *  but the canonical data form is uppercase. */
  code: string;
  name: string;
  emoji: string;

  visaFree: {
    eligible: boolean;
    type: "unilateral" | "bilateral" | null;
    maxStay: number | null; // days
    policyStart: string | null; // ISO date
    policyEnd: string | null; // null if permanent
    purposes: string[];
    passportValidity: number; // months
    stayLimitNote: string | null;
  };

  transitVisaFree: {
    eligible: boolean;
    maxStay: number | null; // hours
    requiresThirdCountry: boolean;
    samplePorts: string[];
    totalPorts: number | null;
    regions: number | null;
    passportValidity: number; // months
  };

  regularVisa: {
    available: boolean;
    recommendedType: VisaTypeCode | null;
    processingDays: [number, number] | null;
    passportValidity: number;
    availableTypes: VisaType[];
  };

  sources: { authority: string; url?: string }[];
  lastVerified: string;
  notes: string | null;
}

// ── Decision Rules Output ──

export interface EntryMethod {
  priority: EntryMethodPriority;
  method: string;
  description: string;
}

export interface VisaDashboard {
  verdict: string;
  badge: string;
  difficulty: EntryDifficulty;
  methodDescription: string;
  supportingDetail: string;
  passportValidity: number;
}

// ── Detail Page Types ──

export interface VisaOptionRow {
  method: string;
  eligible: boolean;
  maxStay: string;
  conditions: string;
  recommendation: boolean;
}

export interface VisaDetailData {
  dashboard: VisaDashboard;
  countryName: string;
  countryEmoji: string;
  countryCode: string;
  bestMethod: EntryMethod & {
    details: string[];
    restrictions: string[];
  };
  allOptions: VisaOptionRow[];
  requirements: {
    passport: string;
    documents: string[];
    other: string[];
  };
  entryPorts: {
    available: boolean;
    samplePorts: string[];
    totalPorts: number | null;
    regionCount: number | null;
    restriction: string | null;
  };
  applicationGuide: {
    needed: boolean;
    steps: string[];
    processingDays: [number, number] | null;
    fees: string | null;
    embassyNote: string | null;
  };
  faq: { question: string; answer: string }[];
  sources: { authority: string; url?: string }[];
  lastVerified: string;
}
