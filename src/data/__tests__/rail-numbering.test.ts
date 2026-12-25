import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import TransportPage from "@/app/transport/page";
import UpdatesPage from "@/app/updates/page";
import {
	RAIL_NUMBERING_NOTICE_URL,
	RAIL_TIMETABLE_REPORT_URL,
	TRANSPORT_CONTENT_UPDATED_AT,
	transportContent,
} from "@/data/transport-content";
import { travelUpdates } from "@/data/updates-content";

test("the rail guide explains December 28 numbering with separate claim-specific verification", () => {
	const html = renderToStaticMarkup(TransportPage());
	assert.match(html, /December 28, 2026 \(00:00 China time\)/);
	assert.match(html, /G, T and K prefixes/);
	assert.match(html, /exact travel date/);
	assert.match(html, /check your order and current station notices/);
	assert.ok(html.includes(RAIL_NUMBERING_NOTICE_URL));
	assert.ok(html.includes(RAIL_TIMETABLE_REPORT_URL));
	assert.doesNotMatch(html, /G trains \(fastest high-speed\), D trains/);
	const trust = transportContent.trust;
	assert.equal(trust.railNumbering.metadata.lastVerified, TRANSPORT_CONTENT_UPDATED_AT);
	for (const item of [trust.railBooking, trust.metroAccess, trust.domesticFlights]) {
		assert.equal(item.metadata.lastVerified, "2026-12-07");
	}
});

test("the dated rail update links the official report and transport guide", () => {
	const update = travelUpdates.find((item) => item.sourceUrl === RAIL_TIMETABLE_REPORT_URL);
	assert.ok(update);
	assert.equal(update.date, "2026-12-10");
	assert.equal(update.category, "Transport");
	assert.equal(update.relatedHref, "/transport");
	assert.match(update.description, /December 28/);
	const html = renderToStaticMarkup(UpdatesPage());
	assert.ok(html.includes(RAIL_TIMETABLE_REPORT_URL));
	assert.match(html, /high-speed train numbers change on December 28, 2026/);
});
