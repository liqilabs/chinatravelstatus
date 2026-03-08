export interface ReadinessData {
	status: "ready" | "caution" | "unavailable";
	conclusion: string;
}

export interface CountryReadiness {
	payment: ReadinessData;
	internet: ReadinessData;
}

// key 是小写 country code
const readinessData: Record<string, CountryReadiness> = {
	us: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	mx: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	ng: {
		payment: { status: "caution", conclusion: "Card support may be limited — set up Alipay before arrival" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	gb: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	jp: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	sg: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	th: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	au: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	kr: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	de: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	fr: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	ca: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	my: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	id: {
		payment: { status: "caution", conclusion: "Card support may be limited — set up Alipay before arrival" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	ph: {
		payment: { status: "caution", conclusion: "Card support may be limited — set up Alipay before arrival" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	in: {
		payment: { status: "caution", conclusion: "Card support may be limited — set up Alipay before arrival" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	ru: {
		payment: { status: "caution", conclusion: "International card support limited — bring cash and set up Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	it: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	es: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	nl: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	ch: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	se: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	nz: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	br: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	ae: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	sa: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	za: {
		payment: { status: "caution", conclusion: "Card support may be limited — set up Alipay before arrival" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	tr: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	pl: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	ie: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
	at: {
		payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
		internet: { status: "ready", conclusion: "Roaming eSIM keeps your apps working" },
	},
};

const defaultReadiness: CountryReadiness = {
	payment: { status: "ready", conclusion: "Foreign cards work on Alipay" },
	internet: {
		status: "ready",
		conclusion: "Roaming eSIM keeps your apps working",
	},
};

/** 获取指定国家的 readiness 数据，找不到则返回默认 */
export function getReadiness(countryCode: string): CountryReadiness {
	return readinessData[countryCode.toLowerCase()] ?? defaultReadiness;
}
