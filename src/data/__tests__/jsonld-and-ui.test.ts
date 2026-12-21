import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BrandLogo } from "@/components/BrandLogo";
import { CountryDetector } from "@/components/CountryDetector";
import { HomePage } from "@/components/HomePage";
import { UpdatesFeed } from "@/components/UpdatesFeed";
import { ComparisonTable } from "@/components/content/ComparisonTable";
import { EntrySection } from "@/components/visa/EntrySection";
import { countries, countryList } from "@/data/countries";
import { generateDashboard } from "@/data/rules";
import { getRecentUpdates, travelUpdates } from "@/data/updates-content";
import {
	breadcrumbJsonLd,
	faqPageJsonLd,
	itemListJsonLd,
	organizationJsonLd,
	webSiteJsonLd,
} from "@/lib/jsonld";

describe("JSON-LD XSS escaping", () => {
	test("escapes angle brackets so </script> cannot break out of script tags", () => {
		const raw = faqPageJsonLd([
			{
				question: "Can I bring </script><script>alert(1)</script>?",
				answer: "Use official <rules>.",
			},
		]);

		assert.ok(!raw.includes("</script>"));
		assert.ok(!raw.includes("<"));
		const parsed = JSON.parse(raw);
		assert.strictEqual(
			parsed.mainEntity[0].name,
			"Can I bring </script><script>alert(1)</script>?",
		);

		const crumb = breadcrumbJsonLd([{ name: "A<B", path: "/visa" }]);
		assert.ok(!crumb.includes("<"));
		const list = itemListJsonLd([{ name: "C<D", path: "/visa/us" }]);
		assert.ok(!list.includes("<"));
		assert.doesNotThrow(() => JSON.parse(webSiteJsonLd()));
		assert.doesNotThrow(() => JSON.parse(organizationJsonLd()));
	});
});

describe("updates feed UTC date handling", () => {
	test("keeps travelUpdates sorted descending and filters inclusively by UTC day", () => {
		for (let i = 1; i < travelUpdates.length; i++) {
			assert.ok(
				travelUpdates[i - 1].date >= travelUpdates[i].date,
				`Expected descending order at index ${i}`,
			);
		}

		const exactBoundary = getRecentUpdates(30, new Date("2026-12-31T23:59:59.000Z"));
		assert.ok(exactBoundary.some((item) => item.date === "2026-12-01"));

		const pastBoundary = getRecentUpdates(30, new Date("2027-01-01T00:00:00.000Z"));
		assert.ok(!pastBoundary.some((item) => item.date === "2026-12-01"));
	});
});

describe("UI regression contracts", () => {
	test("HomePage elevates CountryDetector stacking layer above VisaSummaryCard", () => {
		const html = renderToStaticMarkup(
			createElement(HomePage, {
				detectedCountry: "gb",
				recentUpdates: travelUpdates.slice(0, 2),
			}),
		);

		assert.match(html, /class="cts-stage-glow"/);
		assert.match(html, /class="relative z-20 mt-4 sm:mt-6"/);
		assert.ok(html.includes("United Kingdom"));
	});

	test("CountryDetector exposes listbox ARIA attributes on trigger button", () => {
		const html = renderToStaticMarkup(
			createElement(CountryDetector, {
				countries: countryList,
				selectedCode: "US",
				onSelect: () => {},
			}),
		);

		assert.match(html, /aria-expanded="false"/);
		assert.match(html, /aria-haspopup="listbox"/);
		assert.match(html, /aria-controls="/);
	});

	test("EntrySection keeps badge non-wrapping with high-contrast status badge classes", () => {
		const html = renderToStaticMarkup(
			createElement(EntrySection, {
				dashboard: generateDashboard(countries.us),
				countryName: countries.us.name,
				countryEmoji: countries.us.emoji,
				lastVerified: countries.us.lastVerified,
				sources: countries.us.sources,
			}),
		);

		assert.match(html, /flex flex-wrap items-center/);
		assert.match(html, /whitespace-nowrap/);
		assert.match(html, /cts-status-badge-medium/);
	});

	test("ComparisonTable renders providerUrls even when logoDomains is omitted", () => {
		const html = renderToStaticMarkup(
			createElement(ComparisonTable, {
				headers: ["Provider", "Price"],
				rows: [["Airalo", "$4"]],
				providerUrls: ["https://www.airalo.com/china-esim"],
			}),
		);

		assert.match(html, /href="https:\/\/www\.airalo\.com\/china-esim"/);
		assert.match(html, /rel="nofollow noopener noreferrer"/);
	});

	test("UpdatesFeed renders UTC date and machine-readable dateTime attribute", () => {
		const html = renderToStaticMarkup(
			createElement(UpdatesFeed, {
				items: [travelUpdates.find((item) => item.date === "2026-12-01")!],
			}),
		);

		assert.match(html, /<time dateTime="2026-12-01"/);
		assert.ok(html.includes("Dec 1, 2026"));
	});

	test("BrandLogo renders empty markup when Brandfetch client ID is not configured", () => {
		const html = renderToStaticMarkup(
			createElement(BrandLogo, {
				domain: "alipay.com",
				name: "Alipay",
			}),
		);

		assert.strictEqual(html, "");
	});
});
