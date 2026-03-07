import type {
  CountryVisaData,
  EntryDifficulty,
  EntryMethod,
  VisaDashboard,
} from "./types";

/**
 * Determine entry difficulty based on visa eligibility.
 *
 * - visaFree.eligible        -> "easy"
 * - transitVisaFree.eligible -> "medium"
 * - otherwise                -> "hard"
 */
export function getEntryDifficulty(country: CountryVisaData): EntryDifficulty {
  if (country.visaFree.eligible) return "easy";
  if (country.transitVisaFree.eligible) return "medium";
  return "hard";
}

/**
 * Recommend the best entry method following priority order:
 *
 * P1: unilateral visa-free
 * P2: bilateral mutual visa-free
 * P3: 240h transit visa-free
 * P4: regular visa application
 */
export function getBestEntryMethod(country: CountryVisaData): EntryMethod {
  // P1: Unilateral visa-free
  if (country.visaFree.eligible && country.visaFree.type === "unilateral") {
    const stay = country.visaFree.maxStay ?? 30;
    return {
      priority: 1,
      method: "30-day visa-free entry",
      description: `Use ${stay}-day visa-free entry. No visa application needed.`,
    };
  }

  // P2: Bilateral mutual visa-free
  if (country.visaFree.eligible && country.visaFree.type === "bilateral") {
    const stay = country.visaFree.maxStay ?? 30;
    return {
      priority: 2,
      method: "Mutual visa-free entry",
      description: `Use ${stay}-day mutual visa-free entry. No visa application needed.`,
    };
  }

  // P3: 240-hour transit visa-free
  if (country.transitVisaFree.eligible) {
    return {
      priority: 3,
      method: "240-hour transit visa-free",
      description: "Use 240-hour transit visa-free via major cities.",
    };
  }

  // P4: Regular visa application
  const visaType = country.regularVisa.recommendedType ?? "L";
  return {
    priority: 4,
    method: `${visaType} visa application`,
    description: `Apply for ${visaType} visa at Chinese embassy.`,
  };
}

/**
 * Generate the full dashboard data for a country.
 *
 * Combines difficulty + best method into a display-ready structure
 * consumed by the frontend dashboard component.
 */
export function generateDashboard(country: CountryVisaData): VisaDashboard {
  const difficulty = getEntryDifficulty(country);
  const bestMethod = getBestEntryMethod(country);

  // ── Verdict & badge ──

  let verdict: string;
  let badge: string;

  switch (difficulty) {
    case "easy":
      verdict = `\u2705 Yes, visa-free (${country.visaFree.maxStay ?? "?"} days)`;
      badge = "Easy";
      break;
    case "medium":
      verdict = `\u26A0\uFE0F Transit visa-free only (${country.transitVisaFree.maxStay ?? "?"}h)`;
      badge = "Transit only";
      break;
    case "hard":
      verdict = "\u274C Visa required";
      badge = "Visa required";
      break;
  }

  // ── Supporting detail ──

  let supportingDetail: string;

  switch (difficulty) {
    case "easy":
      supportingDetail =
        country.visaFree.policyEnd !== null
          ? `Valid until ${country.visaFree.policyEnd}`
          : "Permanent policy";
      break;
    case "medium":
      supportingDetail = "Requires onward ticket to a third country";
      break;
    case "hard": {
      const days = country.regularVisa.processingDays;
      supportingDetail = days
        ? `Processing time: ${days[0]}\u2013${days[1]} business days`
        : "Contact embassy for processing time";
      break;
    }
  }

  // ── Passport validity (derived from best method priority) ──

  let passportValidity: number;

  if (bestMethod.priority <= 2) {
    passportValidity = country.visaFree.passportValidity;
  } else if (bestMethod.priority === 3) {
    passportValidity = country.transitVisaFree.passportValidity;
  } else {
    passportValidity = country.regularVisa.passportValidity;
  }

  return {
    verdict,
    badge,
    difficulty,
    methodDescription: bestMethod.description,
    supportingDetail,
    passportValidity,
  };
}
