// ── Visa Types ──

export type VisaType =
  | "L"
  | "M"
  | "F"
  | "S"
  | "X1"
  | "X2"
  | "Z"
  | "Q1"
  | "Q2"
  | "R";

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
  code: string; // ISO 3166-1 alpha-2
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
  };

  transitVisaFree: {
    eligible: boolean;
    maxStay: number | null; // hours
    requiresThirdCountry: boolean;
    ports: string[];
    regions: number | null;
    passportValidity: number; // months
  };

  regularVisa: {
    available: boolean;
    recommendedType: VisaType | null;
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
  methodLabel: string;
  methodDescription: string;
  supportingDetail: string;
  passportValidity: number;
}
