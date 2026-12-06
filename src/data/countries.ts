import type { CountryVisaData } from "./types";

type Source = CountryVisaData["sources"][number];

const LAST_VERIFIED = "2026-12-07";

const transitSamplePorts = [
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

const unilateralPurposes = ["tourism", "business", "family_visit", "exchange", "transit"];
const bilateralPurposes = ["tourism", "business", "family_visit", "transit"];
const easyVisaTypes = [
  { code: "L", name: "Tourist", description: "For tourism purposes" },
  { code: "M", name: "Business", description: "For business activities" },
];
const standardVisaTypes = [
  { code: "L", name: "Tourist", description: "For tourism purposes" },
  { code: "M", name: "Business", description: "For business activities" },
  { code: "F", name: "Exchange", description: "For exchange visits" },
];

const sourceUnilateral2026Extension: Source = {
  authority: "Chinese MFA briefing extending unilateral visa-free policy through 2028",
  url: "https://www.mfa.gov.cn/eng/xw/fyrbt/lxjzh/202612/t20261201_12070867.html",
};
const sourceUnilateral2024Group: Source = {
  authority: "Chinese MFA briefing on the 38-country visa-free expansion",
  url: "https://www.mfa.gov.cn/eng/xw/fyrbt/lxjzh/202411/t20241122_11531664.html",
};
const sourceUnilateralLatam: Source = {
  authority: "Chinese MFA briefing on visa-free entry for Brazil, Argentina, Chile, Peru, and Uruguay",
  url: "https://www.mfa.gov.cn/eng/xw/fyrbt/202505/t20250515_11623657.html",
};
const sourceUnilateralGcc: Source = {
  authority: "Chinese MFA briefing on visa-free entry for Saudi Arabia, Oman, Kuwait, and Bahrain",
  url: "https://www.mfa.gov.cn/mfa_eng/xw/fyrbt/lxjzh/202505/t20250528_11635366.html",
};
const sourceUnilateralRussia: Source = {
  authority: "Chinese MFA briefing on the extension of visa-free entry for Russia",
  url: "https://www.mfa.gov.cn/eng/xw/fyrbt/lxjzh/202605/t20260520_11914528.html",
};
const sourceUnilateralCurrentFaq: Source = {
  authority: "China Consular Service FAQs on visa-free entry",
  url: "https://cs.mfa.gov.cn/lh/lhqz_149493/cjwd/",
};
const sourceUnilateralSweden: Source = {
  authority: "Chinese MFA briefing on adding Sweden to the visa-free scheme",
  url: "https://www.mfa.gov.cn/eng/xw/fyrbt/lxjzh/202511/t20251103_11746024.html",
};
const sourceUnilateralCanadaUk: Source = {
  authority: "Chinese MFA briefing on adding Canada and the United Kingdom to the visa-free scheme",
  url: "https://www.mfa.gov.cn/eng/xw/fyrbt/fyrbt/202602/t20260215_11860467.html",
};
const sourceMutualVisaExemption: Source = {
  authority: "China Consular Service mutual visa exemption agreements list",
  url: "https://cs.mfa.gov.cn/lh/lhqz_149493/list/202607/t20260713_11981384.html",
};
const sourceNiaMutualAgreements: Source = {
  authority: "National Immigration Administration details of mutual visa exemption agreements",
  url: "https://en.nia.gov.cn/n147418/n147463/c181470/content.html",
};
const sourceNiaMutualFaq: Source = {
  authority: "National Immigration Administration Q&A on mutual visa exemption agreements",
  url: "https://en.nia.gov.cn/n147418/n147463/c183401/content.html",
};
const sourceSingaporeVisaFree: Source = {
  authority: "Chinese Embassy in Singapore visa-free entry notice",
  url: "https://sg.china-embassy.gov.cn/eng/fyrth/202405/t20240530_11347687.htm",
};
const sourceMalaysiaVisaFree: Source = {
  authority: "Chinese Embassy in Malaysia mutual visa exemption FAQ",
  url: "https://my.china-embassy.gov.cn/eng/fwzc/lsyw/qz/202508/t20250801_11681401.htm",
};
const sourceTransitPolicy: Source = {
  authority: "National Immigration Administration 240-hour transit policy",
  url: "https://en.nia.gov.cn/n147418/n147463/c183412/content.html",
};
const sourceTransitPorts: Source = {
  authority: "National Immigration Administration notice on 65 transit ports",
  url: "https://en.nia.gov.cn/n147418/n147468/c187308/content.html",
};
const sourceRegularVisaGuide: Source = {
  authority: "China Consular Service visa application instructions",
  url: "https://cs.mfa.gov.cn/lh/lhqz_149493/qzxz/202608/t20260806_11999100.html",
};

function makeTransitVisaFree(eligible: boolean): CountryVisaData["transitVisaFree"] {
  if (!eligible) {
    return {
      eligible: false,
      maxStay: null,
      requiresThirdCountry: false,
      samplePorts: [],
      totalPorts: null,
      regions: null,
      passportValidity: 6,
    };
  }

  return {
    eligible: true,
    maxStay: 240,
    requiresThirdCountry: true,
    samplePorts: transitSamplePorts,
    totalPorts: 65,
    regions: 24,
    passportValidity: 3,
  };
}

function makeRegularVisa(
  processingDays: [number, number] | null,
  availableTypes: CountryVisaData["regularVisa"]["availableTypes"],
): CountryVisaData["regularVisa"] {
  return {
    available: true,
    processingDays,
    passportValidity: 6,
    availableTypes: [...availableTypes],
  };
}

function makeUnilateralCountry({
  code,
  name,
  emoji,
  policyStart,
  policyEnd,
  sources,
  notes,
  transitEligible,
  lastVerified = LAST_VERIFIED,
}: {
  code: string;
  name: string;
  emoji: string;
  policyStart: string;
  policyEnd: string | null;
  sources: Source[];
  notes: string | null;
  transitEligible: boolean;
  lastVerified?: string;
}): CountryVisaData {
  return {
    code,
    name,
    emoji,
    visaFree: {
      eligible: true,
      type: "unilateral",
      maxStay: 30,
      policyStart,
      policyEnd,
      purposes: unilateralPurposes,
      passportValidity: 6,
      stayLimitNote: null,
    },
    transitVisaFree: makeTransitVisaFree(transitEligible),
    regularVisa: makeRegularVisa(null, easyVisaTypes),
    sources,
    lastVerified,
    notes,
  };
}

function makeBilateralCountry({
  code,
  name,
  emoji,
  policyStart,
  sources,
  notes,
  transitEligible,
  stayLimitNote = null,
}: {
  code: string;
  name: string;
  emoji: string;
  policyStart: string;
  sources: Source[];
  notes: string | null;
  transitEligible: boolean;
  stayLimitNote?: string | null;
}): CountryVisaData {
  return {
    code,
    name,
    emoji,
    visaFree: {
      eligible: true,
      type: "bilateral",
      maxStay: 30,
      policyStart,
      policyEnd: null,
      purposes: bilateralPurposes,
      passportValidity: 6,
      stayLimitNote,
    },
    transitVisaFree: makeTransitVisaFree(transitEligible),
    regularVisa: makeRegularVisa(null, easyVisaTypes),
    sources,
    lastVerified: LAST_VERIFIED,
    notes,
  };
}

function makeTransitOnlyCountry({
  code,
  name,
  emoji,
  notes,
}: {
  code: string;
  name: string;
  emoji: string;
  notes: string | null;
}): CountryVisaData {
  return {
    code,
    name,
    emoji,
    visaFree: {
      eligible: false,
      type: null,
      maxStay: null,
      policyStart: null,
      policyEnd: null,
      purposes: [],
      passportValidity: 6,
      stayLimitNote: null,
    },
    transitVisaFree: makeTransitVisaFree(true),
    regularVisa: makeRegularVisa(null, standardVisaTypes),
    sources: [sourceTransitPolicy, sourceTransitPorts, sourceRegularVisaGuide],
    lastVerified: LAST_VERIFIED,
    notes,
  };
}

function makeVisaRequiredCountry({
  code,
  name,
  emoji,
}: {
  code: string;
  name: string;
  emoji: string;
}): CountryVisaData {
  return {
    code,
    name,
    emoji,
    visaFree: {
      eligible: false,
      type: null,
      maxStay: null,
      policyStart: null,
      policyEnd: null,
      purposes: [],
      passportValidity: 6,
      stayLimitNote: null,
    },
    transitVisaFree: makeTransitVisaFree(false),
    regularVisa: makeRegularVisa(null, standardVisaTypes),
    sources: [sourceUnilateralCurrentFaq, sourceMutualVisaExemption, sourceTransitPolicy, sourceRegularVisaGuide],
    lastVerified: LAST_VERIFIED,
    notes: null,
  };
}

const us = makeTransitOnlyCountry({
  code: "US",
  name: "United States",
  emoji: "\u{1F1FA}\u{1F1F8}",
  notes: "No current unilateral or bilateral visa-free policy for ordinary passport holders; 240-hour transit is the simplified option.",
});

const mx = makeTransitOnlyCountry({
  code: "MX",
  name: "Mexico",
  emoji: "\u{1F1F2}\u{1F1FD}",
  notes: "240-hour transit visa-free eligible.",
});

const ng = makeVisaRequiredCountry({
  code: "NG",
  name: "Nigeria",
  emoji: "\u{1F1F3}\u{1F1EC}",
});

const gb = makeUnilateralCountry({
  code: "GB",
  name: "United Kingdom",
  emoji: "\u{1F1EC}\u{1F1E7}",
  policyStart: "2026-02-17",
  policyEnd: "2028-12-31",
  sources: [sourceUnilateral2026Extension, sourceUnilateralCurrentFaq, sourceUnilateralCanadaUk, sourceTransitPolicy],
  notes: "Added to China's unilateral visa-free scheme on February 17, 2026; extended through December 31, 2028.",
  transitEligible: true,
});

const jp = makeUnilateralCountry({
  code: "JP",
  name: "Japan",
  emoji: "\u{1F1EF}\u{1F1F5}",
  policyStart: "2024-11-30",
  policyEnd: "2028-12-31",
  sources: [sourceUnilateral2026Extension, sourceUnilateralCurrentFaq, sourceUnilateral2024Group, sourceTransitPolicy],
  notes: "Included in China's 30-day unilateral visa-free scheme from November 30, 2024; extended through December 31, 2028.",
  transitEligible: true,
});

const sg = makeBilateralCountry({
  code: "SG",
  name: "Singapore",
  emoji: "\u{1F1F8}\u{1F1EC}",
  policyStart: "2024-02-09",
  sources: [sourceMutualVisaExemption, sourceSingaporeVisaFree, sourceTransitPolicy],
  notes: "Mutual visa-free arrangement for ordinary passport holders.",
  transitEligible: true,
});

const th = makeBilateralCountry({
  code: "TH",
  name: "Thailand",
  emoji: "\u{1F1F9}\u{1F1ED}",
  policyStart: "2024-03-01",
  sources: [sourceMutualVisaExemption, sourceNiaMutualAgreements, sourceNiaMutualFaq, sourceTransitPolicy],
  notes: "Mutual visa-free arrangement for ordinary passport holders.",
  transitEligible: false,
  stayLimitNote: "Visa-free stays are limited to 30 days per trip and may not exceed 90 days within any 180-day period.",
});

const au = makeUnilateralCountry({
  code: "AU",
  name: "Australia",
  emoji: "\u{1F1E6}\u{1F1FA}",
  policyStart: "2024-11-30",
  policyEnd: "2028-12-31",
  sources: [sourceUnilateral2026Extension, sourceUnilateralCurrentFaq, sourceUnilateral2024Group, sourceTransitPolicy],
  notes: "Included in China's 30-day unilateral visa-free scheme from November 30, 2024; extended through December 31, 2028.",
  transitEligible: true,
});

const kr = makeUnilateralCountry({
  code: "KR",
  name: "South Korea",
  emoji: "\u{1F1F0}\u{1F1F7}",
  policyStart: "2024-11-30",
  policyEnd: "2028-12-31",
  sources: [sourceUnilateral2026Extension, sourceUnilateralCurrentFaq, sourceUnilateral2024Group, sourceTransitPolicy],
  notes: "Included in China's 30-day unilateral visa-free scheme from November 30, 2024; extended through December 31, 2028.",
  transitEligible: true,
});

const de = makeUnilateralCountry({
  code: "DE",
  name: "Germany",
  emoji: "\u{1F1E9}\u{1F1EA}",
  policyStart: "2024-11-30",
  policyEnd: "2028-12-31",
  sources: [sourceUnilateral2026Extension, sourceUnilateralCurrentFaq, sourceUnilateral2024Group, sourceTransitPolicy],
  notes: "Included in China's 30-day unilateral visa-free scheme from November 30, 2024; extended through December 31, 2028.",
  transitEligible: true,
});

const fr = makeUnilateralCountry({
  code: "FR",
  name: "France",
  emoji: "\u{1F1EB}\u{1F1F7}",
  policyStart: "2024-11-30",
  policyEnd: "2028-12-31",
  sources: [sourceUnilateral2026Extension, sourceUnilateralCurrentFaq, sourceUnilateral2024Group, sourceTransitPolicy],
  notes: "Included in China's 30-day unilateral visa-free scheme from November 30, 2024; extended through December 31, 2028.",
  transitEligible: true,
});

const ca = makeUnilateralCountry({
  code: "CA",
  name: "Canada",
  emoji: "\u{1F1E8}\u{1F1E6}",
  policyStart: "2026-02-17",
  policyEnd: "2028-12-31",
  sources: [sourceUnilateral2026Extension, sourceUnilateralCurrentFaq, sourceUnilateralCanadaUk, sourceTransitPolicy],
  notes: "Added to China's unilateral visa-free scheme on February 17, 2026; extended through December 31, 2028.",
  transitEligible: true,
});

const my = makeBilateralCountry({
  code: "MY",
  name: "Malaysia",
  emoji: "\u{1F1F2}\u{1F1FE}",
  policyStart: "2025-07-17",
  sources: [sourceMutualVisaExemption, sourceMalaysiaVisaFree, sourceTransitPolicy],
  notes: "Mutual visa-free arrangement for ordinary passport holders.",
  transitEligible: false,
  stayLimitNote: "Visa-free stays are limited to 30 days per trip and may not exceed 90 days within any 180-day period.",
});

const id = makeTransitOnlyCountry({
  code: "ID",
  name: "Indonesia",
  emoji: "\u{1F1EE}\u{1F1E9}",
  notes: "240-hour transit visa-free eligible.",
});

const ph = makeVisaRequiredCountry({
  code: "PH",
  name: "Philippines",
  emoji: "\u{1F1F5}\u{1F1ED}",
});

const ind = makeVisaRequiredCountry({
  code: "IN",
  name: "India",
  emoji: "\u{1F1EE}\u{1F1F3}",
});

const ru = makeUnilateralCountry({
  code: "RU",
  name: "Russia",
  emoji: "\u{1F1F7}\u{1F1FA}",
  policyStart: "2025-09-15",
  policyEnd: "2028-12-31",
  sources: [sourceUnilateral2026Extension, sourceUnilateralCurrentFaq, sourceUnilateralRussia, sourceTransitPolicy],
  notes: "Temporary unilateral visa-free arrangement for ordinary passport holders; extended through December 31, 2028.",
  transitEligible: true,
});

const it = makeUnilateralCountry({
  code: "IT",
  name: "Italy",
  emoji: "\u{1F1EE}\u{1F1F9}",
  policyStart: "2024-11-30",
  policyEnd: "2028-12-31",
  sources: [sourceUnilateral2026Extension, sourceUnilateralCurrentFaq, sourceUnilateral2024Group, sourceTransitPolicy],
  notes: "Included in China's 30-day unilateral visa-free scheme from November 30, 2024; extended through December 31, 2028.",
  transitEligible: true,
});

const es = makeUnilateralCountry({
  code: "ES",
  name: "Spain",
  emoji: "\u{1F1EA}\u{1F1F8}",
  policyStart: "2024-11-30",
  policyEnd: "2028-12-31",
  sources: [sourceUnilateral2026Extension, sourceUnilateralCurrentFaq, sourceUnilateral2024Group, sourceTransitPolicy],
  notes: "Included in China's 30-day unilateral visa-free scheme from November 30, 2024; extended through December 31, 2028.",
  transitEligible: true,
});

const nl = makeUnilateralCountry({
  code: "NL",
  name: "Netherlands",
  emoji: "\u{1F1F3}\u{1F1F1}",
  policyStart: "2024-11-30",
  policyEnd: "2028-12-31",
  sources: [sourceUnilateral2026Extension, sourceUnilateralCurrentFaq, sourceUnilateral2024Group, sourceTransitPolicy],
  notes: "Included in China's 30-day unilateral visa-free scheme from November 30, 2024; extended through December 31, 2028.",
  transitEligible: true,
});

const ch = makeUnilateralCountry({
  code: "CH",
  name: "Switzerland",
  emoji: "\u{1F1E8}\u{1F1ED}",
  policyStart: "2024-11-30",
  policyEnd: "2028-12-31",
  sources: [sourceUnilateral2026Extension, sourceUnilateralCurrentFaq, sourceUnilateral2024Group, sourceTransitPolicy],
  notes: "Included in China's 30-day unilateral visa-free scheme from November 30, 2024; extended through December 31, 2028.",
  transitEligible: true,
});

const se = makeUnilateralCountry({
  code: "SE",
  name: "Sweden",
  emoji: "\u{1F1F8}\u{1F1EA}",
  policyStart: "2025-11-10",
  policyEnd: "2028-12-31",
  sources: [sourceUnilateral2026Extension, sourceUnilateralCurrentFaq, sourceUnilateralSweden, sourceTransitPolicy],
  notes: "Added to China's unilateral visa-free scheme on November 10, 2025; extended through December 31, 2028.",
  transitEligible: true,
});

const nz = makeUnilateralCountry({
  code: "NZ",
  name: "New Zealand",
  emoji: "\u{1F1F3}\u{1F1FF}",
  policyStart: "2024-11-30",
  policyEnd: "2028-12-31",
  sources: [sourceUnilateral2026Extension, sourceUnilateralCurrentFaq, sourceUnilateral2024Group, sourceTransitPolicy],
  notes: "Included in China's 30-day unilateral visa-free scheme from November 30, 2024; extended through December 31, 2028.",
  transitEligible: true,
});

const br = makeUnilateralCountry({
  code: "BR",
  name: "Brazil",
  emoji: "\u{1F1E7}\u{1F1F7}",
  policyStart: "2025-06-01",
  policyEnd: "2028-12-31",
  sources: [sourceUnilateral2026Extension, sourceUnilateralCurrentFaq, sourceUnilateralLatam, sourceTransitPolicy],
  notes: "Included in China's unilateral visa-free scheme from June 1, 2025; extended through December 31, 2028.",
  transitEligible: true,
});

const ae = makeBilateralCountry({
  code: "AE",
  name: "United Arab Emirates",
  emoji: "\u{1F1E6}\u{1F1EA}",
  policyStart: "2018-01-16",
  sources: [sourceMutualVisaExemption, sourceNiaMutualAgreements, sourceTransitPolicy],
  notes: "Mutual visa-free arrangement for ordinary passport holders.",
  transitEligible: true,
});

const sa = makeUnilateralCountry({
  code: "SA",
  name: "Saudi Arabia",
  emoji: "\u{1F1F8}\u{1F1E6}",
  policyStart: "2025-06-09",
  policyEnd: "2028-12-31",
  sources: [sourceUnilateral2026Extension, sourceUnilateralCurrentFaq, sourceUnilateralGcc, sourceTransitPolicy],
  notes: "Included in China's unilateral visa-free scheme from June 9, 2025; extended through December 31, 2028.",
  transitEligible: false,
});

const za = makeVisaRequiredCountry({
  code: "ZA",
  name: "South Africa",
  emoji: "\u{1F1FF}\u{1F1E6}",
});

const tr = makeVisaRequiredCountry({
  code: "TR",
  name: "Turkey",
  emoji: "\u{1F1F9}\u{1F1F7}",
});

const pl = makeUnilateralCountry({
  code: "PL",
  name: "Poland",
  emoji: "\u{1F1F5}\u{1F1F1}",
  policyStart: "2024-11-30",
  policyEnd: "2028-12-31",
  sources: [sourceUnilateral2026Extension, sourceUnilateralCurrentFaq, sourceUnilateral2024Group, sourceTransitPolicy],
  notes: "Included in China's 30-day unilateral visa-free scheme from November 30, 2024; extended through December 31, 2028.",
  transitEligible: true,
});

const ie = makeUnilateralCountry({
  code: "IE",
  name: "Ireland",
  emoji: "\u{1F1EE}\u{1F1EA}",
  policyStart: "2024-11-30",
  policyEnd: "2028-12-31",
  sources: [sourceUnilateral2026Extension, sourceUnilateralCurrentFaq, sourceUnilateral2024Group, sourceTransitPolicy],
  notes: "Included in China's 30-day unilateral visa-free scheme from November 30, 2024; extended through December 31, 2028.",
  transitEligible: true,
});

const at = makeUnilateralCountry({
  code: "AT",
  name: "Austria",
  emoji: "\u{1F1E6}\u{1F1F9}",
  policyStart: "2024-11-30",
  policyEnd: "2028-12-31",
  sources: [sourceUnilateral2026Extension, sourceUnilateralCurrentFaq, sourceUnilateral2024Group, sourceTransitPolicy],
  notes: "Included in China's 30-day unilateral visa-free scheme from November 30, 2024; extended through December 31, 2028.",
  transitEligible: true,
});

export const countries: Record<string, CountryVisaData> = {
  us,
  mx,
  ng,
  gb,
  jp,
  sg,
  th,
  au,
  kr,
  de,
  fr,
  ca,
  my,
  id,
  ph,
  in: ind,
  ru,
  it,
  es,
  nl,
  ch,
  se,
  nz,
  br,
  ae,
  sa,
  za,
  tr,
  pl,
  ie,
  at,
};

export const countryList: { code: string; name: string; emoji: string }[] = [
  { code: "AE", name: ae.name, emoji: ae.emoji },
  { code: "AT", name: at.name, emoji: at.emoji },
  { code: "AU", name: au.name, emoji: au.emoji },
  { code: "BR", name: br.name, emoji: br.emoji },
  { code: "CA", name: ca.name, emoji: ca.emoji },
  { code: "CH", name: ch.name, emoji: ch.emoji },
  { code: "DE", name: de.name, emoji: de.emoji },
  { code: "ES", name: es.name, emoji: es.emoji },
  { code: "FR", name: fr.name, emoji: fr.emoji },
  { code: "GB", name: gb.name, emoji: gb.emoji },
  { code: "ID", name: id.name, emoji: id.emoji },
  { code: "IE", name: ie.name, emoji: ie.emoji },
  { code: "IN", name: ind.name, emoji: ind.emoji },
  { code: "IT", name: it.name, emoji: it.emoji },
  { code: "JP", name: jp.name, emoji: jp.emoji },
  { code: "KR", name: kr.name, emoji: kr.emoji },
  { code: "MX", name: mx.name, emoji: mx.emoji },
  { code: "MY", name: my.name, emoji: my.emoji },
  { code: "NG", name: ng.name, emoji: ng.emoji },
  { code: "NL", name: nl.name, emoji: nl.emoji },
  { code: "NZ", name: nz.name, emoji: nz.emoji },
  { code: "PH", name: ph.name, emoji: ph.emoji },
  { code: "PL", name: pl.name, emoji: pl.emoji },
  { code: "RU", name: ru.name, emoji: ru.emoji },
  { code: "SA", name: sa.name, emoji: sa.emoji },
  { code: "SE", name: se.name, emoji: se.emoji },
  { code: "SG", name: sg.name, emoji: sg.emoji },
  { code: "TH", name: th.name, emoji: th.emoji },
  { code: "TR", name: tr.name, emoji: tr.emoji },
  { code: "US", name: us.name, emoji: us.emoji },
  { code: "ZA", name: za.name, emoji: za.emoji },
];

/**
 * Canonical format: UPPERCASE ISO alpha-2 (e.g. "US", "MX") — used in countryList, CountryVisaData.code.
 * Lookup key: lowercase (e.g. "us", "mx") — used as keys in the `countries` record.
 * This function converts any format to the lowercase lookup key.
 */
export function normalizeCountryCode(code: string): string {
  return code.toLowerCase();
}
