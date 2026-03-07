import { describe, test } from "node:test";
import assert from "node:assert";
import { countries } from "../countries";
import {
	generateDashboard,
	getEntryDifficulty,
	getBestEntryMethod,
} from "../rules";
import type { CountryVisaData } from "../types";

// ── Dashboard output tests ──

describe("generateDashboard", () => {
	test("US should be Easy with visa-free 30 days", () => {
		const dashboard = generateDashboard(countries.us);
		assert.strictEqual(dashboard.difficulty, "easy");
		assert.strictEqual(dashboard.badge, "Easy");
		assert.ok(dashboard.verdict.includes("visa-free"));
		assert.ok(dashboard.verdict.includes("30"));
	});

	test("Mexico should be Medium with transit visa-free 240h", () => {
		const dashboard = generateDashboard(countries.mx);
		assert.strictEqual(dashboard.difficulty, "medium");
		assert.strictEqual(dashboard.badge, "Transit only");
		assert.ok(dashboard.verdict.includes("240"));
	});

	test("Nigeria should be Hard with visa required", () => {
		const dashboard = generateDashboard(countries.ng);
		assert.strictEqual(dashboard.difficulty, "hard");
		assert.strictEqual(dashboard.badge, "Visa required");
	});
});

// ── getEntryDifficulty tests ──

describe("getEntryDifficulty", () => {
	test("returns correct values", () => {
		assert.strictEqual(getEntryDifficulty(countries.us), "easy");
		assert.strictEqual(getEntryDifficulty(countries.mx), "medium");
		assert.strictEqual(getEntryDifficulty(countries.ng), "hard");
	});
});

// ── getBestEntryMethod priority tests ──

describe("getBestEntryMethod", () => {
	test("US best method is P1 (unilateral visa-free)", () => {
		const method = getBestEntryMethod(countries.us);
		assert.strictEqual(method.priority, 1);
	});

	test("Mexico best method is P3 (transit visa-free)", () => {
		const method = getBestEntryMethod(countries.mx);
		assert.strictEqual(method.priority, 3);
	});

	test("Nigeria best method is P4 (regular visa)", () => {
		const method = getBestEntryMethod(countries.ng);
		assert.strictEqual(method.priority, 4);
	});
});

// ── Data fact verification (prevent drift) ──

describe("data facts", () => {
	test("US visa-free policyEnd is 2026-12-31", () => {
		assert.strictEqual(countries.us.visaFree.policyEnd, "2026-12-31");
	});

	test("US transit regions is 24", () => {
		assert.strictEqual(countries.us.transitVisaFree.regions, 24);
	});

	test("US transit passportValidity is 3", () => {
		assert.strictEqual(countries.us.transitVisaFree.passportValidity, 3);
	});
});

// ── Edge cases: null handling ──

describe("edge cases", () => {
	test("generateDashboard handles null policyEnd gracefully", () => {
		const testCountry: CountryVisaData = {
			...countries.us,
			visaFree: { ...countries.us.visaFree, policyEnd: null },
		};
		const dashboard = generateDashboard(testCountry);
		assert.ok(dashboard.supportingDetail.includes("Permanent"));
	});

	test("generateDashboard handles null processingDays gracefully", () => {
		const testCountry: CountryVisaData = {
			...countries.ng,
			regularVisa: {
				...countries.ng.regularVisa,
				processingDays: null as [number, number] | null,
			},
		};
		const dashboard = generateDashboard(testCountry);
		assert.strictEqual(dashboard.difficulty, "hard");
		// Should not crash; supportingDetail should have a fallback
		assert.ok(dashboard.supportingDetail.length > 0);
	});
});
