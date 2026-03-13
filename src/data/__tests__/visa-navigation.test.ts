import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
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

	test("related country guides exclude the current country and stay within the policy cluster", () => {
		const relatedToUs = getRelatedCountryGuides("US");
		assert.ok(relatedToUs.length > 0, "expected related guides for US");
		assert.ok(!relatedToUs.some((country) => country.code === "US"));
		assert.deepStrictEqual(
			relatedToUs.map((country) => country.code),
			["ID", "MX"],
		);
	});
});
