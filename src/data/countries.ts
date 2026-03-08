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

// ── UK: Easy (unilateral visa-free 30 days) ──

const gb: CountryVisaData = {
  code: "GB",
  name: "United Kingdom",
  emoji: "\u{1F1EC}\u{1F1E7}",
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
      authority: "UK Government Travel Advice",
      url: "https://www.gov.uk/foreign-travel-advice/china/entry-requirements",
    },
  ],
  lastVerified: "2026-03-01",
  notes: "Added to unilateral visa-free list in November 2024",
};

// ── Japan: Easy (unilateral visa-free 30 days) ──

const jp: CountryVisaData = {
  code: "JP",
  name: "Japan",
  emoji: "\u{1F1EF}\u{1F1F5}",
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
      authority: "Ministry of Foreign Affairs of Japan",
      url: "https://www.anzen.mofa.go.jp/info/pcinfectionspothazardinfo_009.html",
    },
  ],
  lastVerified: "2026-03-01",
  notes: "Added to unilateral visa-free list in November 2024",
};

// ── Singapore: Easy (bilateral visa-free 30 days) ──

const sg: CountryVisaData = {
  code: "SG",
  name: "Singapore",
  emoji: "\u{1F1F8}\u{1F1EC}",
  visaFree: {
    eligible: true,
    type: "bilateral",
    maxStay: 30,
    policyStart: "2024-02-09",
    policyEnd: null,
    purposes: ["tourism", "business", "family_visit", "transit"],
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
      authority: "Ministry of Foreign Affairs Singapore",
      url: "https://www.mfa.gov.sg/Overseas-Mission/Beijing",
    },
  ],
  lastVerified: "2026-03-01",
  notes: "Bilateral mutual visa-free agreement since February 2024",
};

// ── Thailand: Easy (bilateral visa-free 30 days, no transit) ──

const th: CountryVisaData = {
  code: "TH",
  name: "Thailand",
  emoji: "\u{1F1F9}\u{1F1ED}",
  visaFree: {
    eligible: true,
    type: "bilateral",
    maxStay: 30,
    policyStart: "2024-03-01",
    policyEnd: null,
    purposes: ["tourism", "business", "family_visit", "transit"],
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
      authority: "Royal Thai Embassy Beijing",
      url: "https://beijing.thaiembassy.org/",
    },
  ],
  lastVerified: "2026-03-01",
  notes: "Bilateral mutual visa-free agreement since March 2024",
};

// ── Australia: Easy (unilateral visa-free 30 days) ──

const au: CountryVisaData = {
  code: "AU",
  name: "Australia",
  emoji: "\u{1F1E6}\u{1F1FA}",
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
      authority: "Australian Government Smartraveller",
      url: "https://www.smartraveller.gov.au/destinations/asia/china",
    },
  ],
  lastVerified: "2026-03-01",
  notes: "Added to unilateral visa-free list in November 2024",
};

// ── Exports ──

// ── Step 5: 22 additional countries (KR, DE, FR, CA, MY, ID, PH, IN, RU, IT, ES, NL, CH, SE, NZ, BR, AE, SA, ZA, TR, PL, IE, AT) ──
// Sources: NIA unilateral visa-free list (Nov 2024, extended to Dec 2026)
// https://en.nia.gov.cn/n147418/n147463/c183390/content.html

// Helper for unilateral P1 countries (same structure)
function makeUnilateralP1(
  code: string,
  name: string,
  emoji: string,
  govSource: { authority: string; url: string },
  notes: string | null = "Added to unilateral visa-free list in November 2024",
  policyStart = "2024-11-30",
  policyEnd: string | null = "2026-12-31",
): CountryVisaData {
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
        url: "https://en.nia.gov.cn/n147418/n147463/c183390/content.html",
      },
      govSource,
    ],
    lastVerified: "2026-03-01",
    notes,
  };
}

const kr = makeUnilateralP1("KR", "South Korea", "\u{1F1F0}\u{1F1F7}", {
  authority: "Korean Ministry of Foreign Affairs",
  url: "https://www.0404.go.kr/dev/country_view.mofa?idx=101&hash=&chkvalue=no1&stext=&continent=&region=&country_nm=%EC%A4%91%EA%B5%AD&sel_continent=&sel_region=",
});

const de = makeUnilateralP1("DE", "Germany", "\u{1F1E9}\u{1F1EA}", {
  authority: "German Federal Foreign Office",
  url: "https://www.auswaertiges-amt.de/de/reiseundsicherheit/chinasicherheit/200466",
});

const fr = makeUnilateralP1("FR", "France", "\u{1F1EB}\u{1F1F7}", {
  authority: "France Diplomatie",
  url: "https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/chine/",
});

const ca = makeUnilateralP1("CA", "Canada", "\u{1F1E8}\u{1F1E6}", {
  authority: "Government of Canada Travel Advisory",
  url: "https://travel.gc.ca/destinations/china",
});

const it = makeUnilateralP1("IT", "Italy", "\u{1F1EE}\u{1F1F9}", {
  authority: "Farnesina - Italian Ministry of Foreign Affairs",
  url: "https://www.viaggiaresicuri.it/find-country/country/CHN",
});

const es = makeUnilateralP1("ES", "Spain", "\u{1F1EA}\u{1F1F8}", {
  authority: "Spanish Ministry of Foreign Affairs",
  url: "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=china",
});

const nl = makeUnilateralP1("NL", "Netherlands", "\u{1F1F3}\u{1F1F1}", {
  authority: "Netherlands Ministry of Foreign Affairs",
  url: "https://www.nederlandwereldwijd.nl/reisadvies/china",
});

const ch = makeUnilateralP1("CH", "Switzerland", "\u{1F1E8}\u{1F1ED}", {
  authority: "Swiss Federal Department of Foreign Affairs",
  url: "https://www.eda.admin.ch/en/travel-advice-for-china",
});

const se = makeUnilateralP1("SE", "Sweden", "\u{1F1F8}\u{1F1EA}", {
  authority: "Swedish Ministry of Foreign Affairs",
  url: "https://www.swedenabroad.se/sv/om-utlandet-f%C3%B6r-svenska-medborgare/kina/reseinformation/",
});

const nz = makeUnilateralP1("NZ", "New Zealand", "\u{1F1F3}\u{1F1FF}", {
  authority: "New Zealand Government SafeTravel",
  url: "https://www.safetravel.govt.nz/destinations/china",
});

const br = makeUnilateralP1("BR", "Brazil", "\u{1F1E7}\u{1F1F7}", {
  authority: "Brazilian Ministry of Foreign Affairs",
  url: "https://www.portalconsular.itamaraty.gov.br/guias-de-paises/china",
});

const ae = makeUnilateralP1("AE", "United Arab Emirates", "\u{1F1E6}\u{1F1EA}", {
  authority: "UAE Ministry of Foreign Affairs",
  url: "https://www.mofaic.gov.ae/en/Missions/Beijing/UAE-Relationships/Visit--Country",
});

const sa = makeUnilateralP1("SA", "Saudi Arabia", "\u{1F1F8}\u{1F1E6}", {
  authority: "Saudi Ministry of Foreign Affairs",
  url: "https://embassies.mofa.gov.sa/sites/China/EN/AboutHostingCountry/RulesAndRegulations/Pages/default.aspx",
});

const tr = makeUnilateralP1("TR", "Turkey", "\u{1F1F9}\u{1F1F7}", {
  authority: "Turkish Ministry of Foreign Affairs",
  url: "https://www.mfa.gov.tr/cin-halk-cumhuriyeti-seyahat-edecek-turk-vatandaslarinin-dikkatine.tr.mfa",
});

const pl = makeUnilateralP1("PL", "Poland", "\u{1F1F5}\u{1F1F1}", {
  authority: "Polish Ministry of Foreign Affairs",
  url: "https://www.gov.pl/web/china",
});

const ie = makeUnilateralP1("IE", "Ireland", "\u{1F1EE}\u{1F1EA}", {
  authority: "Department of Foreign Affairs Ireland",
  url: "https://www.dfa.ie/irish-embassy/china/our-services/travel-advice-china/",
});

const at = makeUnilateralP1("AT", "Austria", "\u{1F1E6}\u{1F1F9}", {
  authority: "Austrian Federal Ministry for European and International Affairs",
  url: "https://www.bmeia.gv.at/reise-services/reiseinformation/land/china/",
});

// Russia: temporary unilateral visa-free (Sept 2025 – Sept 2026)
const ru = makeUnilateralP1(
  "RU", "Russia", "\u{1F1F7}\u{1F1FA}",
  {
    authority: "Russian Ministry of Foreign Affairs",
    url: "https://www.mid.ru/en/maps/cn/",
  },
  "Temporary unilateral visa-free arrangement (Sept 2025 – Sept 2026)",
  "2025-09-15",
  "2026-09-14",
);

// ── Malaysia: Easy (bilateral visa-free 30 days) ──

const my: CountryVisaData = {
  code: "MY",
  name: "Malaysia",
  emoji: "\u{1F1F2}\u{1F1FE}",
  visaFree: {
    eligible: true,
    type: "bilateral",
    maxStay: 30,
    policyStart: "2024-12-01",
    policyEnd: null,
    purposes: ["tourism", "business", "family_visit", "transit"],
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
      url: "https://en.nia.gov.cn/n147418/n147463/c183390/content.html",
    },
    {
      authority: "Malaysian Ministry of Foreign Affairs",
      url: "https://www.kln.gov.my/web/chn_beijing/",
    },
  ],
  lastVerified: "2026-03-01",
  notes: "Bilateral mutual visa-free agreement since December 2024",
};

// ── Indonesia: Medium (transit visa-free only) ──

const id: CountryVisaData = {
  code: "ID",
  name: "Indonesia",
  emoji: "\u{1F1EE}\u{1F1E9}",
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
      url: "https://en.nia.gov.cn/n147418/n147463/c183390/content.html",
    },
    {
      authority: "Indonesian Embassy in Beijing",
      url: "https://kemlu.go.id/beijing/en",
    },
  ],
  lastVerified: "2026-03-01",
  notes: "240-hour transit visa-free eligible",
};

// ── Philippines: Hard (regular visa only) ──

const ph: CountryVisaData = {
  code: "PH",
  name: "Philippines",
  emoji: "\u{1F1F5}\u{1F1ED}",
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
    ],
  },
  sources: [
    {
      authority: "National Immigration Administration of China",
      url: "https://en.nia.gov.cn/n147418/n147463/c183390/content.html",
    },
    {
      authority: "Philippine Embassy in Beijing",
      url: "https://beijingpe.dfa.gov.ph/",
    },
  ],
  lastVerified: "2026-03-01",
  notes: null,
};

// ── India: Hard (regular visa only) ──

const ind: CountryVisaData = {
  code: "IN",
  name: "India",
  emoji: "\u{1F1EE}\u{1F1F3}",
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
      url: "https://en.nia.gov.cn/n147418/n147463/c183390/content.html",
    },
    {
      authority: "Indian Embassy in Beijing",
      url: "https://www.eoibeijing.gov.in/",
    },
  ],
  lastVerified: "2026-03-01",
  notes: null,
};

// ── South Africa: Medium (transit visa-free only) ──

const za: CountryVisaData = {
  code: "ZA",
  name: "South Africa",
  emoji: "\u{1F1FF}\u{1F1E6}",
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
    processingDays: [5, 15],
    passportValidity: 6,
    availableTypes: [
      { code: "L", name: "Tourist", description: "For tourism purposes" },
      { code: "M", name: "Business", description: "For business activities" },
    ],
  },
  sources: [
    {
      authority: "National Immigration Administration of China",
      url: "https://en.nia.gov.cn/n147418/n147463/c183390/content.html",
    },
    {
      authority: "South African Department of International Relations",
      url: "https://www.dirco.gov.za/beijing/",
    },
  ],
  lastVerified: "2026-03-01",
  notes: "240-hour transit visa-free eligible",
};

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
