import { describe, test } from "node:test";
import assert from "node:assert";
import { countries } from "../countries";
import {
	generateDashboard,
	getEntryDifficulty,
	getBestEntryMethod,
	generateVisaDetail,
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

// ── generateVisaDetail tests ──

describe("generateVisaDetail", () => {
	test("US (easy) has correct structure", () => {
		const detail = generateVisaDetail(countries.us);
		assert.strictEqual(detail.countryName, "United States");
		assert.strictEqual(detail.dashboard.difficulty, "easy");
		assert.strictEqual(detail.bestMethod.priority, 1);
		assert.ok(detail.bestMethod.details.length > 0);
		assert.ok(detail.bestMethod.restrictions.length > 0);
		assert.ok(detail.allOptions.length >= 2);
		assert.ok(detail.faq.length >= 3);
		assert.ok(detail.sources.length > 0);
	});

	test("US shows entry ports (transit eligible)", () => {
		const detail = generateVisaDetail(countries.us);
		assert.strictEqual(detail.entryPorts.available, true);
		assert.ok(detail.entryPorts.ports.length > 0);
		assert.strictEqual(detail.entryPorts.regionCount, 24);
	});

	test("US does not show application guide", () => {
		const detail = generateVisaDetail(countries.us);
		assert.strictEqual(detail.applicationGuide.needed, false);
		assert.strictEqual(detail.applicationGuide.steps.length, 0);
	});

	test("Mexico (medium) has transit-focused content", () => {
		const detail = generateVisaDetail(countries.mx);
		assert.strictEqual(detail.dashboard.difficulty, "medium");
		assert.strictEqual(detail.bestMethod.priority, 3);
		assert.strictEqual(detail.entryPorts.available, true);
		assert.strictEqual(detail.applicationGuide.needed, false);
	});

	test("Nigeria (hard) shows application guide, not entry ports", () => {
		const detail = generateVisaDetail(countries.ng);
		assert.strictEqual(detail.dashboard.difficulty, "hard");
		assert.strictEqual(detail.bestMethod.priority, 4);
		assert.strictEqual(detail.entryPorts.available, false);
		assert.strictEqual(detail.applicationGuide.needed, true);
		assert.ok(detail.applicationGuide.steps.length > 0);
		assert.ok(detail.applicationGuide.processingDays !== null);
	});

	test("allOptions always includes visa-free and transit rows", () => {
		const detail = generateVisaDetail(countries.us);
		const methods = detail.allOptions.map((o) => o.method);
		assert.ok(methods.some((m) => m.includes("free") || m.includes("Free")));
	});

	test("recommended option is marked in allOptions", () => {
		const detail = generateVisaDetail(countries.us);
		const recommended = detail.allOptions.filter((o) => o.recommendation);
		assert.strictEqual(recommended.length, 1);
	});
});

// ── Step 2: New country tests ──

describe("bilateral countries", () => {
	test("Singapore best method is P2 (bilateral visa-free)", () => {
		const method = getBestEntryMethod(countries.sg);
		assert.strictEqual(method.priority, 2);
	});

	test("Thailand best method is P2 (bilateral visa-free)", () => {
		const method = getBestEntryMethod(countries.th);
		assert.strictEqual(method.priority, 2);
	});

	test("Thailand transit visa-free is not eligible", () => {
		assert.strictEqual(countries.th.transitVisaFree.eligible, false);
	});

	test("Singapore supportingDetail includes Permanent", () => {
		const dashboard = generateDashboard(countries.sg);
		assert.ok(dashboard.supportingDetail.includes("Permanent"));
	});

	test("GB and JP are P1 (unilateral)", () => {
		assert.strictEqual(getBestEntryMethod(countries.gb).priority, 1);
		assert.strictEqual(getBestEntryMethod(countries.jp).priority, 1);
	});

	test("AU is P1 (unilateral)", () => {
		assert.strictEqual(getBestEntryMethod(countries.au).priority, 1);
	});
});

// ── Data accuracy tests ──

describe("visa detail factual accuracy", () => {
	test("Mexico (medium) FAQ passport validity uses transit value (3 months), not visaFree (6)", () => {
		const detail = generateVisaDetail(countries.mx);
		const passportFaq = detail.faq.find((f) =>
			f.question.includes("passport"),
		);
		assert.ok(passportFaq);
		assert.ok(
			passportFaq.answer.includes("3"),
			`Expected 3 months for transit, got: ${passportFaq.answer}`,
		);
		assert.ok(
			!passportFaq.answer.includes("6"),
			`Should not say 6 months for transit country: ${passportFaq.answer}`,
		);
	});

	test("regular visa allOptions row does not hardcode a specific stay duration", () => {
		const detail = generateVisaDetail(countries.ng);
		const visaRow = detail.allOptions.find((o) =>
			o.method.includes("visa application"),
		);
		assert.ok(visaRow);
		assert.ok(
			!visaRow.maxStay.includes("30–90"),
			`maxStay should not be a fabricated range: ${visaRow.maxStay}`,
		);
	});

	test("Indonesia (medium) FAQ passport validity uses transit value (3 months)", () => {
		const detail = generateVisaDetail(countries.id);
		const passportFaq = detail.faq.find((f) =>
			f.question.includes("passport"),
		);
		assert.ok(passportFaq);
		assert.ok(
			passportFaq.answer.includes("3"),
			`Expected 3 months for transit, got: ${passportFaq.answer}`,
		);
	});
});

// ── All countries validation (regression guard) ──

describe("all countries validation", () => {
	test("generateDashboard succeeds for every country", () => {
		for (const [code, country] of Object.entries(countries)) {
			const dashboard = generateDashboard(country);
			assert.ok(dashboard.verdict, `${code}: missing verdict`);
			assert.ok(dashboard.badge, `${code}: missing badge`);
			assert.ok(["easy", "medium", "hard"].includes(dashboard.difficulty), `${code}: invalid difficulty`);
			assert.ok(dashboard.methodDescription, `${code}: missing methodDescription`);
		}
	});

	test("generateVisaDetail succeeds for every country", () => {
		for (const [code, country] of Object.entries(countries)) {
			const detail = generateVisaDetail(country);
			assert.ok(detail.faq.length > 0, `${code}: no FAQ generated`);
			assert.ok(detail.allOptions.length >= 2, `${code}: too few options`);
			assert.ok(detail.sources.length > 0, `${code}: no sources`);
		}
	});
});
