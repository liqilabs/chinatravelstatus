import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
	getCountryGuideHref,
	getRelatedCountryGuides,
	getTopCountryGuides,
	getVisaPolicyClusters,
} from "@/data/visa-navigation";

describe("visa navigation helpers", () => {
	test("top country guides follow the fixed priority order", () => {
		assert.deepStrictEqual(
			getTopCountryGuides().map((country) => country.code),
			["US", "GB", "CA", "AU", "JP", "SG", "TH", "DE"],
		);
	});

	test("policy clusters keep countries in alphabetical browse order", () => {
		const clusters = getVisaPolicyClusters();
		const unilateral = clusters.find((cluster) => cluster.id === "unilateral");
		assert.ok(unilateral, "unilateral cluster missing");
		assert.deepStrictEqual(
			unilateral.countries.map((country) => country.name),
			[...unilateral.countries.map((country) => country.name)].sort((a, b) => a.localeCompare(b)),
		);
	});

	test("country guide hrefs use lowercase ISO alpha-2 canonical paths", () => {
		assert.strictEqual(getCountryGuideHref("US"), "/visa/us");
		assert.strictEqual(getCountryGuideHref("gb"), "/visa/gb");
	});

	test("related country guides use deterministic canonical-key ordering", () => {
		const relatedToGb = getRelatedCountryGuides("GB");
		assert.ok(relatedToGb.length > 0, "expected related guides for GB");
		assert.ok(!relatedToGb.some((country) => country.code === "GB"));
		assert.deepStrictEqual(
			relatedToGb.map((country) => country.code),
			["AT", "AU", "BR", "CA"],
		);
	});
});
