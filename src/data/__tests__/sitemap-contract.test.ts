import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
	buildCountrySitemapEntries,
	buildStaticSitemapEntries,
	getLatestAvailableDate,
} from "@/lib/sitemap";

describe("sitemap freshness contract", () => {
	test("country pages use lowercase canonical URLs and skip records without lastVerified", () => {
		const entries = buildCountrySitemapEntries([
			{ code: "US", lastVerified: "2026-02-17" },
			{ code: "GB", lastVerified: null },
			{ code: "CA" },
		]);

		assert.deepStrictEqual(entries, [
			{
				url: "https://chinatravelstatus.com/visa/us",
				lastModified: "2026-02-17",
				changeFrequency: "weekly",
				priority: 0.9,
			},
		]);
	});

	test("updates page omits page-specific freshness when no archive date exists", () => {
		const updatesEntry = buildStaticSitemapEntries({
			siteContentUpdatedAt: "2026-03-11",
			latestCountryVerified: "2026-03-07",
			latestUpdateDate: undefined,
			paymentUpdatedAt: "2026-03-11",
			internetUpdatedAt: "2026-03-11",
			flightsUpdatedAt: "2026-03-11",
			hotelsUpdatedAt: "2026-03-11",
			transportUpdatedAt: "2026-03-11",
		}).find((entry) => entry.url.endsWith("/updates"));

		assert.deepStrictEqual(updatesEntry, {
			url: "https://chinatravelstatus.com/updates",
			changeFrequency: "daily",
			priority: 0.6,
		});
	});

	test("trust pages stay indexable without fabricated page-owned freshness", () => {
		const entries = buildStaticSitemapEntries({
			siteContentUpdatedAt: "2026-03-11",
			latestCountryVerified: "2026-03-07",
			latestUpdateDate: "2026-03-07",
			paymentUpdatedAt: "2026-03-11",
			internetUpdatedAt: "2026-03-11",
			flightsUpdatedAt: "2026-03-11",
			hotelsUpdatedAt: "2026-03-11",
			transportUpdatedAt: "2026-03-11",
		});

		for (const path of ["/about", "/data-sources", "/contact"]) {
			const entry = entries.find((candidate) => candidate.url.endsWith(path));
			assert.ok(entry, `missing ${path} entry`);
			if (!entry) {
				continue;
			}
			assert.ok(!("lastModified" in entry), `${path} should omit lastModified`);
		}
	});

	test("latest available date prefers the newest real source date", () => {
		assert.strictEqual(
			getLatestAvailableDate(["2026-03-01", undefined, "2026-03-07", null]),
			"2026-03-07",
		);
		assert.strictEqual(getLatestAvailableDate([undefined, null]), undefined);
	});
});
