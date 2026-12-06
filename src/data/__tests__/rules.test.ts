import { describe, test } from "node:test";
import assert from "node:assert";
import { countries } from "../countries";
import {
	generateDashboard,
	generateVisaDetail,
	getBestEntryMethod,
	getEntryDifficulty,
} from "../rules";
import type { CountryVisaData } from "../types";

describe("generateDashboard", () => {
	test("United States should be Medium with transit visa-free only", () => {
		const dashboard = generateDashboard(countries.us);
		assert.strictEqual(dashboard.difficulty, "medium");
		assert.strictEqual(dashboard.badge, "Transit only");
		assert.ok(dashboard.verdict.includes("240"));
	});

	test("United Kingdom should be Easy with visa-free entry", () => {
		const dashboard = generateDashboard(countries.gb);
		assert.strictEqual(dashboard.difficulty, "easy");
		assert.strictEqual(dashboard.badge, "Easy");
		assert.ok(dashboard.verdict.includes("visa-free"));
	});

	test("Nigeria should be Hard with visa required", () => {
		const dashboard = generateDashboard(countries.ng);
		assert.strictEqual(dashboard.difficulty, "hard");
		assert.strictEqual(dashboard.badge, "Visa required");
	});
});

describe("getEntryDifficulty", () => {
	test("returns corrected values for core sample countries", () => {
		assert.strictEqual(getEntryDifficulty(countries.us), "medium");
		assert.strictEqual(getEntryDifficulty(countries.gb), "easy");
		assert.strictEqual(getEntryDifficulty(countries.ng), "hard");
	});
});

describe("getBestEntryMethod", () => {
	test("United States best method is P3 (transit visa-free)", () => {
		const method = getBestEntryMethod(countries.us);
		assert.strictEqual(method.priority, 3);
	});

	test("United Kingdom best method is P1 (unilateral visa-free)", () => {
		const method = getBestEntryMethod(countries.gb);
		assert.strictEqual(method.priority, 1);
	});

	test("Singapore best method is P2 (bilateral visa-free)", () => {
		const method = getBestEntryMethod(countries.sg);
		assert.strictEqual(method.priority, 2);
	});

	test("Nigeria best method is P4 (regular visa)", () => {
		const method = getBestEntryMethod(countries.ng);
		assert.strictEqual(method.priority, 4);
	});

	test("Priority 4 defaults to L visa in the rules layer", () => {
		const method = getBestEntryMethod(countries.ng);
		assert.strictEqual(method.method, "L visa application");
		assert.strictEqual(
			method.description,
			"Apply for L visa (tourist) at Chinese embassy.",
		);
	});
});

describe("data facts", () => {
	test("United States is not visa-free", () => {
		assert.strictEqual(countries.us.visaFree.eligible, false);
	});

	test("Canada unilateral visa-free starts on 2026-02-17", () => {
		assert.strictEqual(countries.ca.visaFree.policyStart, "2026-02-17");
	});

	test("Russia's unilateral visa-free extension is reflected in its guide", () => {
		const country = countries.ru;
		const detail = generateVisaDetail(country);
		assert.strictEqual(country.visaFree.policyStart, "2025-09-15");
		assert.strictEqual(country.visaFree.policyEnd, "2028-12-31");
		assert.strictEqual(detail.bestMethod.priority, 1);
		assert.ok(detail.bestMethod.restrictions.includes("Policy valid until 2028-12-31"));
		const recommended = detail.allOptions.find((option) => option.recommendation);
		assert.strictEqual(recommended?.maxStay, "30 days");
		assert.strictEqual(recommended?.conditions, "Valid until 2028-12-31");
		assert.strictEqual(detail.lastVerified, "2026-12-07");
	});

	test("all supported temporary unilateral visa-free countries reflect the 2028-12-31 extension", () => {
		const unilateralCountries = Object.values(countries).filter(
			(country) => country.visaFree.eligible && country.visaFree.type === "unilateral",
		);
		assert.strictEqual(unilateralCountries.length, 19);
		for (const country of unilateralCountries) {
			assert.strictEqual(
				country.visaFree.policyEnd,
				"2028-12-31",
				`${country.code}: expected policyEnd 2028-12-31`,
			);
			assert.ok(
				country.sources.every((source) => !source.url?.includes("cs.mfa.gov.cn/wgrlh/")),
				`${country.code}: must not use retired cs.mfa.gov.cn/wgrlh/ URLs`,
			);
		}
	});

	test("transit policy stores total ports separately from sample ports", () => {
		assert.strictEqual(countries.us.transitVisaFree.totalPorts, 65);
		assert.strictEqual(countries.us.transitVisaFree.regions, 24);
		assert.ok(countries.us.transitVisaFree.samplePorts.length > 0);
		assert.ok(countries.us.transitVisaFree.samplePorts.length < 65);
	});

	test("Thailand bilateral stay rule captures the 90/180 limit", () => {
		assert.ok(countries.th.visaFree.stayLimitNote?.includes("90 days"));
		assert.ok(countries.th.visaFree.stayLimitNote?.includes("180-day"));
	});
});

describe("edge cases", () => {
	test("generateDashboard handles null policyEnd gracefully", () => {
		const testCountry: CountryVisaData = {
			...countries.jp,
			visaFree: {
				...countries.jp.visaFree,
				policyEnd: null,
			},
		};
		const dashboard = generateDashboard(testCountry);
		assert.ok(dashboard.supportingDetail.includes("Permanent"));
	});

	test("generateDashboard handles null processingDays gracefully", () => {
		const testCountry: CountryVisaData = {
			...countries.ng,
			regularVisa: {
				...countries.ng.regularVisa,
				processingDays: null,
			},
		};
		const dashboard = generateDashboard(testCountry);
		assert.strictEqual(dashboard.difficulty, "hard");
		assert.ok(dashboard.supportingDetail.length > 0);
	});
});

describe("generateVisaDetail", () => {
	test("United States (medium) has transit-focused structure", () => {
		const detail = generateVisaDetail(countries.us);
		assert.strictEqual(detail.countryName, "United States");
		assert.strictEqual(detail.dashboard.difficulty, "medium");
		assert.strictEqual(detail.bestMethod.priority, 3);
		assert.strictEqual(detail.entryPorts.available, true);
		assert.strictEqual(detail.entryPorts.totalPorts, 65);
		assert.ok(detail.entryPorts.samplePorts.length > 0);
		assert.strictEqual(detail.applicationGuide.needed, false);
	});

	test("United Kingdom (easy) stays visa-free but still shows transit entry ports", () => {
		const detail = generateVisaDetail(countries.gb);
		assert.strictEqual(detail.dashboard.difficulty, "easy");
		assert.strictEqual(detail.bestMethod.priority, 1);
		assert.strictEqual(detail.entryPorts.available, true);
		assert.strictEqual(detail.entryPorts.totalPorts, 65);
	});

	test("Nigeria (hard) shows application guide and no entry ports", () => {
		const detail = generateVisaDetail(countries.ng);
		assert.strictEqual(detail.dashboard.difficulty, "hard");
		assert.strictEqual(detail.bestMethod.priority, 4);
		assert.strictEqual(detail.entryPorts.available, false);
		assert.strictEqual(detail.applicationGuide.needed, true);
		assert.ok(detail.applicationGuide.steps.length > 0);
	});

	test("Thailand bilateral restrictions include the cumulative stay rule", () => {
		const detail = generateVisaDetail(countries.th);
		assert.ok(
			detail.bestMethod.restrictions.some((restriction) =>
				restriction.includes("90 days within any 180-day period"),
			),
		);
		const visaFreeRow = detail.allOptions.find((row) =>
			row.method.includes("Mutual visa-free"),
		);
		assert.ok(visaFreeRow);
		assert.ok(visaFreeRow.conditions.includes("90 days within any 180-day period"));
	});

	test("recommended option is marked exactly once", () => {
		const detail = generateVisaDetail(countries.us);
		const recommended = detail.allOptions.filter((option) => option.recommendation);
		assert.strictEqual(recommended.length, 1);
	});
});

describe("visa detail factual accuracy", () => {
	test("Mexico FAQ passport validity uses the transit value (3 months)", () => {
		const detail = generateVisaDetail(countries.mx);
		const passportFaq = detail.faq.find((item) =>
			item.question.includes("passport"),
		);
		assert.ok(passportFaq);
		assert.ok(passportFaq.answer.includes("3"));
		assert.ok(!passportFaq.answer.includes("6"));
	});

	test("transit detail text uses the official total port count instead of sample array length", () => {
		const detail = generateVisaDetail(countries.us);
		assert.ok(
			detail.bestMethod.details.some((line) => line.includes("65 ports across 24 regions")),
		);
		assert.ok(
			!detail.bestMethod.details.some((line) => line.includes("10 ports across 24 regions")),
		);
	});

	test("regular visa allOptions row does not fabricate a stay duration", () => {
		const detail = generateVisaDetail(countries.ng);
		const visaRow = detail.allOptions.find((option) =>
			option.method.includes("visa application"),
		);
		assert.ok(visaRow);
		assert.ok(!visaRow.maxStay.includes("30–90"));
	});
});

describe("all countries validation", () => {
	test("generateDashboard succeeds for every country", () => {
		for (const [code, country] of Object.entries(countries)) {
			const dashboard = generateDashboard(country);
			assert.ok(dashboard.verdict, `${code}: missing verdict`);
			assert.ok(dashboard.badge, `${code}: missing badge`);
			assert.ok(
				["easy", "medium", "hard"].includes(dashboard.difficulty),
				`${code}: invalid difficulty`,
			);
			assert.ok(dashboard.methodDescription, `${code}: missing methodDescription`);
		}
	});

	test("generateVisaDetail succeeds for every country with multiple official sources", () => {
		for (const [code, country] of Object.entries(countries)) {
			const detail = generateVisaDetail(country);
			assert.ok(detail.faq.length > 0, `${code}: no FAQ generated`);
			assert.ok(detail.allOptions.length >= 2, `${code}: too few options`);
			assert.ok(detail.sources.length >= 2, `${code}: too few sources`);
			assert.match(detail.lastVerified, /^\d{4}-\d{2}-\d{2}$/, `${code}: missing or invalid verification date`);
			assert.ok(
				!detail.bestMethod.details.some((line) => line.includes("_")),
				`${code}: raw snake_case enum leaked into bestMethod.details`,
			);
		}
	});

	test("humanizes family_visit purpose and keeps difficulty aligned when visaFree.type is null", () => {
		const gbDetail = generateVisaDetail(countries.gb);
		assert.ok(
			gbDetail.bestMethod.details.some((line) => line.includes("family visits")),
		);

		const malformedCountry: CountryVisaData = {
			...countries.us,
			visaFree: {
				...countries.us.visaFree,
				eligible: true,
				type: null,
			},
		};
		assert.strictEqual(getEntryDifficulty(malformedCountry), "medium");
		assert.strictEqual(getBestEntryMethod(malformedCountry).priority, 3);

		const temporaryWithLimit: CountryVisaData = {
			...countries.gb,
			visaFree: {
				...countries.gb.visaFree,
				policyEnd: "2028-12-31",
				stayLimitNote: "Max 90 days within any 180-day period",
			},
		};
		const dashboard = generateDashboard(temporaryWithLimit);
		assert.ok(dashboard.supportingDetail.includes("2028-12-31"));
		assert.ok(dashboard.supportingDetail.includes("90 days"));
	});
});
