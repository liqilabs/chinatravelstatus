export interface ReadinessData {
	status: "ready" | "caution" | "unavailable";
	conclusion: string;
}

export interface CountryReadiness {
	payment: ReadinessData;
	internet: ReadinessData;
}

const internetSetupRequired: ReadinessData = {
	status: "caution",
	conclusion: "Roaming eSIM works well, but set it up before arrival",
};

// Keys are lowercase ISO alpha-2 country codes
const readinessData: Record<string, CountryReadiness> = {
	us: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	mx: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	ng: {
		payment: { status: "caution", conclusion: "Card support may be limited — set up Alipay before arrival" },
		internet: internetSetupRequired,
	},
	gb: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	jp: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	sg: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	th: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	au: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	kr: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	de: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	fr: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	ca: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	my: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	id: {
		payment: { status: "caution", conclusion: "Card support may be limited — set up Alipay before arrival" },
		internet: internetSetupRequired,
	},
	ph: {
		payment: { status: "caution", conclusion: "Card support may be limited — set up Alipay before arrival" },
		internet: internetSetupRequired,
	},
	in: {
		payment: { status: "caution", conclusion: "Card support may be limited — set up Alipay before arrival" },
		internet: internetSetupRequired,
	},
	ru: {
		payment: { status: "caution", conclusion: "International card support limited — bring cash and set up Alipay" },
		internet: internetSetupRequired,
	},
	it: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	es: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	nl: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	ch: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	se: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	nz: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	br: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	ae: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	sa: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	za: {
		payment: { status: "caution", conclusion: "Card support may be limited — set up Alipay before arrival" },
		internet: internetSetupRequired,
	},
	tr: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	pl: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	ie: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
	at: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: internetSetupRequired,
	},
};

const defaultReadiness: CountryReadiness = {
	payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
	internet: internetSetupRequired,
};

/** Returns readiness data for a country code, falling back to default guidance. */
export function getReadiness(countryCode: string): CountryReadiness {
	return readinessData[countryCode.toLowerCase()] ?? defaultReadiness;
}
