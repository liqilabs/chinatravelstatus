import type {
  CountryVisaData,
  EntryDifficulty,
  EntryMethod,
  VisaDashboard,
  VisaDetailData,
  VisaOptionRow,
} from "./types";

const PURPOSE_LABELS: Record<string, string> = {
  tourism: "tourism",
  business: "business",
  family_visit: "family visits",
  exchange: "exchange",
  transit: "transit",
};

function formatPurposes(purposes: string[]): string {
  return purposes
    .map((purpose) => PURPOSE_LABELS[purpose] ?? purpose.replace(/_/g, " "))
    .join(", ");
}

function hasValidVisaFree(country: CountryVisaData): boolean {
  return (
    country.visaFree.eligible &&
    (country.visaFree.type === "unilateral" || country.visaFree.type === "bilateral")
  );
}

function formatVisaFreeConditions(visaFree: CountryVisaData["visaFree"]): string {
  if (visaFree.policyEnd !== null && visaFree.stayLimitNote !== null) {
    return `Valid until ${visaFree.policyEnd}. ${visaFree.stayLimitNote}`;
  }
  if (visaFree.stayLimitNote !== null) {
    return visaFree.stayLimitNote;
  }
  if (visaFree.policyEnd !== null) {
    return `Valid until ${visaFree.policyEnd}`;
  }
  return "Permanent policy";
}

/**
 * Determine entry difficulty based on visa eligibility.
 *
 * - visaFree.eligible (with unilateral/bilateral type) -> "easy"
 * - transitVisaFree.eligible                           -> "medium"
 * - otherwise                                          -> "hard"
 */
export function getEntryDifficulty(country: CountryVisaData): EntryDifficulty {
  if (hasValidVisaFree(country)) return "easy";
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
  return {
    priority: 4,
    method: "L visa application",
    description: "Apply for L visa (tourist) at Chinese embassy.",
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
      supportingDetail = formatVisaFreeConditions(country.visaFree);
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

/**
 * Generate full detail page data for a country.
 */
export function generateVisaDetail(country: CountryVisaData): VisaDetailData {
  const dashboard = generateDashboard(country);
  const bestMethod = getBestEntryMethod(country);
  const difficulty = getEntryDifficulty(country);

  // ── Best method details + restrictions ──

  const details: string[] = [];
  const restrictions: string[] = [];

  switch (bestMethod.priority) {
    case 1: {
      const stay = country.visaFree.maxStay ?? 30;
      details.push(
        `Enter China visa-free for up to ${stay} days`,
        "No visa application or pre-approval required",
        `Valid for: ${formatPurposes(country.visaFree.purposes)}`,
      );
      if (country.visaFree.policyEnd) {
        restrictions.push(`Policy valid until ${country.visaFree.policyEnd}`);
      }
      restrictions.push(
        `Passport must be valid for ${country.visaFree.passportValidity}+ months`,
        `Stay cannot exceed ${stay} days per visit`,
      );
      if (country.visaFree.stayLimitNote) {
        restrictions.push(country.visaFree.stayLimitNote);
      }
      break;
    }
    case 2: {
      const stay = country.visaFree.maxStay ?? 30;
      details.push(
        `Enter China visa-free for up to ${stay} days under mutual agreement`,
        "No visa application or pre-approval required",
        `Valid for: ${formatPurposes(country.visaFree.purposes)}`,
      );
      restrictions.push(
        `Passport must be valid for ${country.visaFree.passportValidity}+ months`,
        `Stay cannot exceed ${stay} days per visit`,
      );
      if (country.visaFree.stayLimitNote) {
        restrictions.push(country.visaFree.stayLimitNote);
      }
      break;
    }
    case 3:
      details.push(
        "Transit through China without a visa for up to 240 hours",
        "Must have a confirmed onward ticket to a third country/region",
        `Available at ${country.transitVisaFree.totalPorts ?? "?"} ports across ${country.transitVisaFree.regions} regions`,
      );
      restrictions.push(
        "Must depart to a different country than your origin",
        `Passport must be valid for ${country.transitVisaFree.passportValidity}+ months`,
        "Stay limited to approved transit regions",
      );
      break;
    case 4: {
      details.push(
        "Apply for an L visa at your nearest Chinese embassy or consulate",
        "Advance application required before travel",
      );
      if (country.regularVisa.processingDays) {
        details.push(
          `Processing time: ${country.regularVisa.processingDays[0]}–${country.regularVisa.processingDays[1]} business days`,
        );
      }
      restrictions.push(
        `Passport must be valid for ${country.regularVisa.passportValidity}+ months`,
        "Must provide supporting documents with application",
      );
      break;
    }
  }

  // ── All options comparison table ──

  const allOptions: VisaOptionRow[] = [];

  // Visa-free row
  if (hasValidVisaFree(country)) {
    allOptions.push({
      method: country.visaFree.type === "bilateral"
        ? "Mutual visa-free"
        : "Visa-free entry",
      eligible: true,
      maxStay: `${country.visaFree.maxStay ?? "?"} days`,
      conditions: formatVisaFreeConditions(country.visaFree),
      recommendation: bestMethod.priority <= 2,
    });
  } else {
    allOptions.push({
      method: "Visa-free entry",
      eligible: false,
      maxStay: "N/A",
      conditions: "Not eligible",
      recommendation: false,
    });
  }

  // Transit visa-free row
  if (country.transitVisaFree.eligible) {
    allOptions.push({
      method: "240h transit visa-free",
      eligible: true,
      maxStay: `${country.transitVisaFree.maxStay ?? 240} hours`,
      conditions: "Requires onward ticket to third country",
      recommendation: bestMethod.priority === 3,
    });
  } else {
    allOptions.push({
      method: "Transit visa-free",
      eligible: false,
      maxStay: "N/A",
      conditions: "Not eligible",
      recommendation: false,
    });
  }

  // Regular visa row
  if (country.regularVisa.available) {
    const days = country.regularVisa.processingDays;
    allOptions.push({
      method: "L visa application",
      eligible: true,
      maxStay: "Varies by visa type",
      conditions: days
        ? `Processing: ${days[0]}–${days[1]} business days`
        : "Contact embassy",
      recommendation: bestMethod.priority === 4,
    });
  }

  // ── Requirements ──

  const passportMonths = bestMethod.priority <= 2
    ? country.visaFree.passportValidity
    : bestMethod.priority === 3
      ? country.transitVisaFree.passportValidity
      : country.regularVisa.passportValidity;

  const documents: string[] = ["Valid passport"];
  const other: string[] = [];

  if (difficulty === "easy") {
    documents.push("Onward travel or proof of itinerary may be requested by airline or border officers");
    other.push("Hotel booking or accommodation details recommended");
  } else if (difficulty === "medium") {
    documents.push(
      "Confirmed onward ticket to a third country/region",
    );
    other.push("Stay within designated transit regions");
  } else {
    documents.push(
      "Completed visa application form",
      "Passport-style photo",
      "Proof of travel itinerary",
      "Hotel reservation or invitation letter",
    );
    other.push(
      "Application fee required",
      "Interview may be required",
    );
  }

  // ── Entry ports (only for transit-eligible) ──

  const entryPorts = {
    available: country.transitVisaFree.eligible,
    samplePorts: country.transitVisaFree.samplePorts,
    totalPorts: country.transitVisaFree.totalPorts,
    regionCount: country.transitVisaFree.regions,
    restriction: country.transitVisaFree.eligible
      ? "Must stay within approved transit regions"
      : null,
  };

  // ── Application guide (only for hard) ──

  const applicationGuide = {
    needed: difficulty === "hard",
    steps: difficulty === "hard"
      ? [
          "Check visa requirements at your nearest Chinese embassy website",
          "Prepare required documents (passport, photo, itinerary, invitation)",
          "Complete the online visa application form",
          "Submit application in person or by mail",
          "Pay the visa processing fee",
          "Wait for processing and collect your passport",
        ]
      : [],
    processingDays: difficulty === "hard" ? country.regularVisa.processingDays : null,
    fees: difficulty === "hard" ? "Varies by country and visa type" : null,
    embassyNote: difficulty === "hard"
      ? "Check your local Chinese embassy website for exact fees and requirements"
      : null,
  };

  // ── FAQ ──

  const faq = generateFaq(country, difficulty);

  return {
    dashboard,
    countryName: country.name,
    countryEmoji: country.emoji,
    countryCode: country.code,
    bestMethod: { ...bestMethod, details, restrictions },
    allOptions,
    requirements: {
      passport: `Valid for at least ${passportMonths} months from entry date`,
      documents,
      other,
    },
    entryPorts,
    applicationGuide,
    faq,
    sources: country.sources,
    lastVerified: country.lastVerified,
  };
}

function generateFaq(
  country: CountryVisaData,
  difficulty: EntryDifficulty,
): { question: string; answer: string }[] {
  const faq: { question: string; answer: string }[] = [];

  if (difficulty === "easy") {
    const stay = country.visaFree.maxStay ?? 30;
    faq.push({
      question: `Do ${country.name} passport holders need a visa for China?`,
      answer: `No. ${country.name} passport holders can enter China visa-free for up to ${stay} days for tourism, business, and other purposes.`,
    });
    faq.push({
      question: "Can I extend my visa-free stay?",
      answer: `The ${stay}-day visa-free stay cannot be extended. If you need to stay longer, you must apply for a visa before your trip.`,
    });
    if (country.transitVisaFree.eligible) {
      faq.push({
        question: "Is transit visa-free entry also available?",
        answer: `Yes, but since you already have visa-free entry for ${stay} days, the 240-hour transit option is typically not needed.`,
      });
    }
    if (country.visaFree.stayLimitNote) {
      faq.push({
        question: "Are there limits on repeated visa-free trips?",
        answer: country.visaFree.stayLimitNote,
      });
    }
  } else if (difficulty === "medium") {
    faq.push({
      question: `Can ${country.name} citizens visit China without a visa?`,
      answer: "Not for a regular visit. However, you can transit through China visa-free for up to 240 hours if you have an onward ticket to a third country.",
    });
    faq.push({
      question: "What counts as a 'third country' for transit?",
      answer: "Your onward destination must be different from the country you arrived from. For example, you cannot fly from and return to the same country.",
    });
    faq.push({
      question: "Which cities can I visit under transit visa-free?",
      answer: `The 240-hour transit visa-free policy covers ${country.transitVisaFree.totalPorts ?? "multiple"} ports across ${country.transitVisaFree.regions} regions. You must stay within the approved transit area of your entry port.`,
    });
  } else {
    faq.push({
      question: `Do ${country.name} citizens need a visa for China?`,
      answer: `Yes. ${country.name} citizens must apply for a visa at a Chinese embassy or consulate before traveling to China.`,
    });
    faq.push({
      question: "How long does the visa application take?",
      answer: country.regularVisa.processingDays
        ? `Standard processing takes ${country.regularVisa.processingDays[0]}–${country.regularVisa.processingDays[1]} business days. Express processing may be available at additional cost.`
        : "Processing times vary. Contact your nearest Chinese embassy for current timelines.",
    });
    faq.push({
      question: "What type of visa should I apply for?",
      answer: `For tourism, apply for an L (Tourist) visa. For business, apply for an M (Business) visa. Your embassy can advise on the best type for your trip.`,
    });
  }

  // Common FAQ for all
  faq.push({
    question: "How long must my passport be valid?",
    answer: `Your passport must be valid for at least ${
      difficulty === "easy"
        ? country.visaFree.passportValidity
        : difficulty === "medium"
          ? country.transitVisaFree.passportValidity
          : country.regularVisa.passportValidity
    } months from your date of entry into China.`,
  });

  return faq;
}
