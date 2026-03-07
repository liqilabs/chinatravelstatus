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
		payment: {
			status: "ready",
			conclusion: "Foreign cards work on Alipay",
		},
		internet: {
			status: "ready",
			conclusion: "Roaming eSIM keeps your apps working",
		},
	},
	mx: {
		payment: {
			status: "ready",
			conclusion: "Foreign cards work on Alipay",
		},
		internet: {
			status: "ready",
			conclusion: "Roaming eSIM keeps your apps working",
		},
	},
	ng: {
		payment: {
			status: "caution",
			conclusion:
				"Card support may be limited — set up Alipay before arrival",
		},
		internet: {
			status: "ready",
			conclusion: "Roaming eSIM keeps your apps working",
		},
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
