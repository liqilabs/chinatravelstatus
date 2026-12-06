const FRANKFURTER_USD_CNY_URL =
	"https://api.frankfurter.dev/v1/latest?base=USD&symbols=CNY";
const EXCHANGE_RATE_TIMEOUT_MS = 4000;

const FALLBACK_RATE = {
	baseCurrency: "USD",
	targetCurrency: "CNY",
	rate: 6.67,
	rateDate: "2026-12-04",
	checkedAt: "2026-12-07T00:00:00.000Z",
	provider: "Bundled fallback reference",
	sourceUrl: null,
	isFallback: true,
} as const;

interface FrankfurterLatestResponse {
	base: string;
	date: string;
	rates: Record<string, number>;
}

export interface ExchangeRateSnapshot {
	baseCurrency: string;
	targetCurrency: string;
	rate: number;
	rateDate: string;
	checkedAt: string;
	provider: string;
	sourceUrl: string | null;
	isFallback: boolean;
}

interface ExchangeRateFetchOptions {
	timeoutMs?: number;
	fetchImpl?: typeof fetch;
}

export function parseUsdCnyExchangeRate(
	data: unknown,
	checkedAt: string,
): ExchangeRateSnapshot | null {
	if (!data || typeof data !== "object") {
		return null;
	}

	const parsed = data as Partial<FrankfurterLatestResponse>;
	if (
		parsed.base !== "USD" ||
		typeof parsed.date !== "string" ||
		!parsed.rates ||
		typeof parsed.rates.CNY !== "number" ||
		!Number.isFinite(parsed.rates.CNY) ||
		parsed.rates.CNY <= 0
	) {
		return null;
	}

	return {
		baseCurrency: parsed.base,
		targetCurrency: "CNY",
		rate: parsed.rates.CNY,
		rateDate: parsed.date,
		checkedAt,
		provider: "Frankfurter",
		sourceUrl: FRANKFURTER_USD_CNY_URL,
		isFallback: false,
	};
}

export function getFallbackUsdCnyExchangeRate(): ExchangeRateSnapshot {
	return { ...FALLBACK_RATE };
}

function createTimeoutSignal(timeoutMs: number): {
	signal: AbortSignal;
	cleanup: () => void;
} {
	if (typeof AbortSignal.timeout === "function") {
		return {
			signal: AbortSignal.timeout(timeoutMs),
			cleanup: () => {},
		};
	}

	const controller = new AbortController();
	const timer = setTimeout(
		() => controller.abort(new Error("Exchange rate request timed out")),
		timeoutMs,
	);
	return {
		signal: controller.signal,
		cleanup: () => clearTimeout(timer),
	};
}

export async function getUsdCnyExchangeRate(
	options: ExchangeRateFetchOptions = {},
): Promise<ExchangeRateSnapshot> {
	const { timeoutMs = EXCHANGE_RATE_TIMEOUT_MS, fetchImpl = globalThis.fetch } = options;
	const { signal, cleanup } = createTimeoutSignal(timeoutMs);

	try {
		const response = await fetchImpl(FRANKFURTER_USD_CNY_URL, {
			headers: {
				accept: "application/json",
			},
			signal,
			next: {
				revalidate: 3600,
			},
		});

		if (!response.ok) {
			throw new Error(`Exchange rate request failed: ${response.status}`);
		}

		const checkedAt = new Date().toISOString();
		const parsed = parseUsdCnyExchangeRate(await response.json(), checkedAt);
		if (!parsed) {
			throw new Error("Unexpected exchange rate response shape");
		}

		return parsed;
	} catch {
		return getFallbackUsdCnyExchangeRate();
	} finally {
		cleanup();
	}
}

export function formatUsdCnyRate(rate: number): string {
	return new Intl.NumberFormat("en-US", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	}).format(rate);
}

export function formatExchangeRateCheckedAt(checkedAt: string): string {
	return new Intl.DateTimeFormat("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
		hour: "numeric",
		minute: "2-digit",
		timeZone: "UTC",
		timeZoneName: "short",
	}).format(new Date(checkedAt));
}
