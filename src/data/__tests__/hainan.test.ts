import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import VisaCountryPage from "@/app/visa/[country]/page";
import HainanVisaPage, { metadata } from "@/app/visa/hainan/page";
import VisaHubPage from "@/app/visa/page";
import { countries } from "@/data/countries";
import { HAINAN_COUNTRIES, HAINAN_PATH } from "@/data/hainan";
import { generateDashboard } from "@/data/rules";
import { travelUpdates } from "@/data/updates-content";
import { buildSitemapEntries } from "@/lib/sitemap";

test("Hainan reference has 81 unique nationalities and dates each itinerary separately", () => {
	const names: string[] = HAINAN_COUNTRIES.flatMap((group) => [...group.countries]);
	assert.equal(names.length, 81);
	assert.equal(new Set(names).size, 81);
	for (const name of ["United States", "Mexico", "Nepal"]) assert.ok(names.includes(name));
	const html = renderToStaticMarkup(createElement(HainanVisaPage));
	assert.match(html, /Enter directly through Hainan.*<time dateTime="2026-12-18"/);
	assert.match(html, /Connect via Guangzhou Baiyun.*<time dateTime="2027-02-01"/);
	assert.match(html, /domestic flight to Hainan within (?:<!-- -->)?24(?:<!-- -->)? hours/);
	assert.match(html, /does not cover other mainland airports/);
	assert.equal(metadata.alternates?.canonical, HAINAN_PATH);
});

test("Hainan is discoverable from visa and updates, with one canonical sitemap entry", () => {
	assert.match(renderToStaticMarkup(createElement(VisaHubPage)), /href="\/visa\/hainan"/);
	assert.equal(travelUpdates[0].relatedHref, HAINAN_PATH);
	assert.equal(travelUpdates[0].date, "2026-12-17");
	assert.equal(buildSitemapEntries().filter((entry) => new URL(entry.url).pathname === HAINAN_PATH).length, 1);
});

test("US and Mexico guides expose Hainan without changing the transit decision rules", async () => {
	for (const code of ["us", "mx"] as const) {
		assert.equal(generateDashboard(countries[code]).difficulty, "medium");
		assert.equal(countries[code].visaFree.eligible, false);
		const html = renderToStaticMarkup(await VisaCountryPage({ params: Promise.resolve({ country: code }) }));
		assert.match(html, /Nationwide: 240-hour transit visa-free/);
		assert.match(html, /href="\/visa\/hainan"/);
		assert.match(html, /separate Hainan waiver/);
		assert.doesNotMatch(html, /Not for a regular visit/);
	}
	const html = renderToStaticMarkup(await VisaCountryPage({ params: Promise.resolve({ country: "in" }) }));
	assert.doesNotMatch(html, /href="\/visa\/hainan"/);
});
