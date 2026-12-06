import assert from "node:assert";
import { describe, test } from "node:test";
import {
	formatExchangeRateCheckedAt,
	formatUsdCnyRate,
	getFallbackUsdCnyExchangeRate,
	getUsdCnyExchangeRate,
	parseUsdCnyExchangeRate,
} from "../exchange-rate";

describe("exchange rate parsing", () => {
	test("parses a valid USD to CNY response", () => {
		const parsed = parseUsdCnyExchangeRate(
			{
				base: "USD",
				date: "2026-03-11",
				rates: {
					CNY: 6.91,
				},
			},
			"2026-03-11T12:00:00.000Z",
		);

		assert.ok(parsed);
		assert.strictEqual(parsed.baseCurrency, "USD");
		assert.strictEqual(parsed.targetCurrency, "CNY");
		assert.strictEqual(parsed.rate, 6.91);
		assert.strictEqual(parsed.isFallback, false);
	});

	test("rejects malformed responses", () => {
		const parsed = parseUsdCnyExchangeRate(
			{
				base: "EUR",
				date: "2026-03-11",
				rates: {},
			},
			"2026-03-11T12:00:00.000Z",
		);

		assert.strictEqual(parsed, null);
	});

	test("rejects zero or negative exchange rates", () => {
		assert.strictEqual(
			parseUsdCnyExchangeRate(
				{ base: "USD", date: "2026-12-04", rates: { CNY: 0 } },
				"2026-12-07T00:00:00.000Z",
			),
			null,
		);
		assert.strictEqual(
			parseUsdCnyExchangeRate(
				{ base: "USD", date: "2026-12-04", rates: { CNY: -6.67 } },
				"2026-12-07T00:00:00.000Z",
			),
			null,
		);
	});
});

describe("exchange rate formatting", () => {
	test("formats rate values with two decimals", () => {
		assert.strictEqual(formatUsdCnyRate(6.9), "6.90");
	});

	test("exposes a stable fallback snapshot", () => {
		const fallback = getFallbackUsdCnyExchangeRate();

		assert.strictEqual(fallback.isFallback, true);
		assert.strictEqual(fallback.baseCurrency, "USD");
		assert.strictEqual(fallback.targetCurrency, "CNY");
		assert.ok(formatExchangeRateCheckedAt(fallback.checkedAt).includes("2026"));
	});
});

describe("exchange rate fallback behavior", () => {
	test("falls back when the upstream responds with a non-200 status", async () => {
		const snapshot = await getUsdCnyExchangeRate({
			fetchImpl: async () =>
				new Response("upstream error", {
					status: 503,
				}),
		});

		assert.strictEqual(snapshot.isFallback, true);
		assert.strictEqual(snapshot.sourceUrl, null);
	});

	test("falls back when fetch throws", async () => {
		const snapshot = await getUsdCnyExchangeRate({
			fetchImpl: async () => {
				throw new Error("network down");
			},
		});

		assert.strictEqual(snapshot.isFallback, true);
	});

	test("falls back when the upstream JSON shape is malformed", async () => {
		const snapshot = await getUsdCnyExchangeRate({
			fetchImpl: async () =>
				Response.json({
					base: "USD",
					date: "2026-03-11",
					rates: {},
				}),
		});

		assert.strictEqual(snapshot.isFallback, true);
	});

	test("falls back when the upstream request times out", async () => {
		const snapshot = await getUsdCnyExchangeRate({
			timeoutMs: 10,
			fetchImpl: async (_input, init) =>
				new Promise((_, reject) => {
					init?.signal?.addEventListener("abort", () => {
						reject(new Error("aborted"));
					});
				}),
		});

		assert.strictEqual(snapshot.isFallback, true);
	});
});
