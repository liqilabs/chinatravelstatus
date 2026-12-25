import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import FlightsPage from "@/app/flights/page";
import HotelsPage from "@/app/hotels/page";
import InternetPage from "@/app/internet/page";
import { flightsContent } from "@/data/flights-content";
import { hotelsContent } from "@/data/hotels-content";
import { internetContent } from "@/data/internet-content";
import PaymentPage from "@/app/payment/page";
import TransportPage from "@/app/transport/page";
import { TrustMetadata } from "@/components/content/TrustMetadata";
import { ExternalLink, getExternalLinkRel } from "@/components/ExternalLink";
import {
	type MaintainedTrustMetadata,
	type NonVisaTrustMetadata,
	type TrustVerificationItem,
	recordBackedSource,
	urlBackedSource,
} from "@/data/non-visa-trust";
import { paymentContent } from "@/data/payment-content";
import { transportContent } from "@/data/transport-content";

type ExternalLinkTestProps = Omit<Parameters<typeof ExternalLink>[0], "children"> & {
	children?: ReactNode;
};

const ExternalLinkForCreateElement = ExternalLink as (
	props: ExternalLinkTestProps,
) => ReturnType<typeof ExternalLink>;

const VALID_SCOPES = new Set([
	"official_policy",
	"platform_rule",
	"maintained_practical_guidance",
]);
const DISALLOWED_SOURCE_URLS = new Set([
	"https://www.alipay.com/",
	"https://pay.weixin.qq.com/",
	"https://www.trip.com",
	"https://www.booking.com",
	"https://www.agoda.com",
	"https://apps.apple.com/",
	"https://www.didiglobal.com/",
	"https://www.bcia.com.cn/",
	"https://www.shanghai-airport.com/",
	"https://en.nia.gov.cn/",
]);

function assertMaintainedMetadata(metadata: NonVisaTrustMetadata) {
	assert.strictEqual(metadata.kind, "maintained");
	assert.ok(metadata.sources.length >= 1, "maintained claim must have at least one source");
	assert.ok(metadata.lastVerified, "maintained claim must include lastVerified");
	assert.ok(
		VALID_SCOPES.has(metadata.verificationScope),
		`unexpected verification scope: ${(metadata as MaintainedTrustMetadata).verificationScope}`,
	);
}

function assertTraceableSources(item: TrustVerificationItem) {
	assert.ok(
		item.metadata.sources.every(
			(source) => {
				if (source.kind === "url") {
					const url = new URL(source.url);
					return url.pathname !== "/" && !DISALLOWED_SOURCE_URLS.has(source.url);
				}

				return /record|batch|snapshot/i.test(source.label);
			},
		),
		`${item.label}: every source must be a claim-specific URL or an identifiable maintenance record`,
	);
}

function assertTrustItem(item: TrustVerificationItem) {
	assert.ok(item.label, "trust item label required");
	assertMaintainedMetadata(item.metadata);
	assertTraceableSources(item);
}

describe("non-visa trust metadata", () => {
	test("payment content keeps trust metadata only for the visible payment claims", () => {
		assert.deepEqual(Object.keys(paymentContent.trust), [
			"cashLegalTender",
			"foreignCardAcceptance",
		]);
		assertTrustItem(paymentContent.trust.cashLegalTender);
		assertTrustItem(paymentContent.trust.foreignCardAcceptance);
	});

	test("internet content keeps trust metadata only for the visible internet claim", () => {
		assert.deepEqual(Object.keys(internetContent.trust), ["esimRoaming"]);
		assertTrustItem(internetContent.trust.esimRoaming);
	});

	test("transport content keeps trust metadata only for the visible transport claims", () => {
		assert.deepEqual(Object.keys(transportContent.trust), [
			"railBooking",
			"railNumbering",
			"metroAccess",
			"domesticFlights",
		]);
		assertTrustItem(transportContent.trust.railBooking);
		assertTrustItem(transportContent.trust.railNumbering);
		assertTrustItem(transportContent.trust.metroAccess);
		assertTrustItem(transportContent.trust.domesticFlights);
	});

	test("flights content keeps trust metadata only for the visible flights claims", () => {
		assert.ok(flightsContent.platforms.every((platform) => !("trust" in platform)));
		assert.deepEqual(Object.keys(flightsContent.trust), [
			"passportSuitability",
			"directRoutes",
			"arrivalGuide",
		]);
		assertTrustItem(flightsContent.trust.passportSuitability);
		assertTrustItem(flightsContent.trust.directRoutes);
		assertTrustItem(flightsContent.trust.arrivalGuide);
	});

	test("hotels content keeps trust metadata only for the visible hotels claim", () => {
		assert.ok(hotelsContent.platforms.every((platform) => !("trust" in platform)));
		assert.deepEqual(Object.keys(hotelsContent.trust), ["foreignGuestPolicy"]);
		assertTrustItem(hotelsContent.trust.foreignGuestPolicy);
	});

	test("payment page only renders the remaining payment trust rows", async () => {
		const originalFetch = global.fetch;
		global.fetch = async () =>
			Response.json({
				base: "USD",
				date: "2026-03-11",
				rates: {
					CNY: 6.91,
				},
			});

		try {
			const html = renderToStaticMarkup(await PaymentPage());
			assert.equal((html.match(/Alipay foreign-card setup/g) ?? []).length, 0);
			assert.equal((html.match(/WeChat Pay foreign-card setup/g) ?? []).length, 0);
			assert.equal((html.match(/Common tourist cash fallback scenarios/g) ?? []).length, 0);
			assert.equal((html.match(/Live exchange-rate quote/g) ?? []).length, 0);
			assert.equal((html.match(/Exchange-rate planning basis/g) ?? []).length, 0);
			assert.equal(
				(html.match(/RMB cash legal-tender rule/g) ?? []).length,
				1,
			);
			assert.equal(
				(html.match(/Direct foreign-card acceptance by scene/g) ?? []).length,
				1,
			);
		} finally {
			global.fetch = originalFetch;
		}
	});

	test("internet page only renders the remaining internet trust rows", () => {
		const html = renderToStaticMarkup(InternetPage());

		assert.equal((html.match(/Blocked and partially available services on local mainland networks/g) ?? []).length, 0);
		assert.equal((html.match(/Recommended starting eSIM option/g) ?? []).length, 0);
		assert.equal((html.match(/eSIM comparison table/g) ?? []).length, 0);
		assert.equal((html.match(/Recommended apps for foreign visitors/g) ?? []).length, 0);
		assert.equal((html.match(/Roaming eSIM practical outcome/g) ?? []).length, 1);
	});

	test("transport page removes didi and taxi trust rows", () => {
		const html = renderToStaticMarkup(TransportPage());

		assert.equal((html.match(/DiDi foreign-visitor usability/g) ?? []).length, 0);
		assert.equal((html.match(/Street-taxi practical payment and communication tips/g) ?? []).length, 0);
		assert.equal((html.match(/China Travel Status ride-hailing review record TR-DIDI-2026-03-11/g) ?? []).length, 0);
		assert.equal((html.match(/China Travel Status DiDi booking-flow check batch TR-DIDI-BATCH-2026-03-11/g) ?? []).length, 0);
		assert.equal((html.match(/China Travel Status taxi review record TR-TAXI-2026-03-11/g) ?? []).length, 0);
		assert.equal((html.match(/China Travel Status airport-taxi queue check batch TR-TAXI-BATCH-2026-03-11/g) ?? []).length, 0);
	});

	test("flights page removes platform and major-airport trust rows", () => {
		const html = renderToStaticMarkup(FlightsPage());

		assert.equal((html.match(/Google Flights recommendation basis/g) ?? []).length, 0);
		assert.equal((html.match(/Skyscanner recommendation basis/g) ?? []).length, 0);
		assert.equal((html.match(/Trip\\.com recommendation basis/g) ?? []).length, 0);
		assert.equal((html.match(/Major airport and gateway planning guidance/g) ?? []).length, 0);
		assert.equal((html.match(/China Travel Status flight-platform review record FL-GFL-2026-03-11/g) ?? []).length, 0);
		assert.equal((html.match(/China Travel Status flight-platform review record FL-SKY-2026-03-11/g) ?? []).length, 0);
		assert.equal((html.match(/China Travel Status flight-platform review record FL-TRP-2026-03-11/g) ?? []).length, 0);
		assert.equal((html.match(/China Travel Status airport review record FL-AIRPORT-2026-03-11/g) ?? []).length, 0);
		assert.equal((html.match(/China Travel Status gateway coverage batch FL-AIRPORT-BATCH-2026-03-11/g) ?? []).length, 0);
	});

	test("flights route guidance uses the current direct-flights source", () => {
		const routeSource = flightsContent.trust.directRoutes.metadata.sources.find(
			(source) => source.kind === "url",
		);

		assert.ok(routeSource && routeSource.kind === "url");
		assert.equal(routeSource.label, "FlightConnections: direct flights to China");
		assert.equal(
			routeSource.url,
			"https://www.flightconnections.com/flights-to-china-cn",
		);
	});

	test("hotels page removes platform recommendation rows and practical warning trust", () => {
		const html = renderToStaticMarkup(HotelsPage());

		assert.equal((html.match(/Trip\\.com recommendation basis/g) ?? []).length, 0);
		assert.equal((html.match(/Booking\\.com recommendation basis/g) ?? []).length, 0);
		assert.equal((html.match(/Agoda recommendation basis/g) ?? []).length, 0);
		assert.equal((html.match(/Practical warning on foreign-passport check-in/g) ?? []).length, 0);
		assert.equal((html.match(/China Travel Status hotel-platform review record HT-TRP-2026-03-11/g) ?? []).length, 0);
		assert.equal((html.match(/China Travel Status hotel-platform review record HT-BKG-2026-03-11/g) ?? []).length, 0);
		assert.equal((html.match(/China Travel Status hotel-platform review record HT-AGO-2026-03-11/g) ?? []).length, 0);
		assert.equal((html.match(/China Travel Status property-check review record HT-WARN-2026-03-11/g) ?? []).length, 0);
		assert.equal((html.match(/China Travel Status foreign-guest experience batch HT-GUEST-BATCH-2026-03-11/g) ?? []).length, 0);
		assert.equal((html.match(/Foreign-guest accommodation registration policy/g) ?? []).length, 1);
	});

	test("trust metadata renders url-backed and record-backed sources differently", () => {
		const html = renderToStaticMarkup(
			createElement(TrustMetadata, {
				title: null,
				metadata: {
					kind: "maintained",
					sources: [
						urlBackedSource("Specific support page", "https://example.com/support/article"),
						recordBackedSource("China Travel Status review record TEST-123"),
					],
					lastVerified: "2026-03-13",
					verificationScope: "platform_rule",
				},
			}),
		);

		assert.match(html, /href="https:\/\/example\.com\/support\/article"/);
		assert.match(html, /rel="noopener noreferrer"/);
		assert.equal((html.match(/<a /g) ?? []).length, 1);
		assert.match(html, /China Travel Status review record TEST-123/);
	});

	test("external link policy only adds nofollow to commercial outbound links", () => {
		assert.equal(getExternalLinkRel("reference"), "noopener noreferrer");
		assert.equal(getExternalLinkRel("commercial"), "nofollow noopener noreferrer");

		const referenceHtml = renderToStaticMarkup(
			createElement(ExternalLinkForCreateElement, {
				href: "https://example.com/policy",
			}, "Reference source"),
		);
		const commercialHtml = renderToStaticMarkup(
			createElement(ExternalLinkForCreateElement, {
				href: "https://example.com/product",
				kind: "commercial",
			}, "Commercial link"),
		);

		assert.match(referenceHtml, /rel="noopener noreferrer"/);
		assert.doesNotMatch(referenceHtml, /nofollow/);
		assert.match(commercialHtml, /rel="nofollow noopener noreferrer"/);
	});

	test("transport page maps domestic-flight trust metadata to the domestic flights section, not the snapshot", () => {
		const html = renderToStaticMarkup(TransportPage());
		const snapshotStart = html.indexOf("Transport Snapshot");
		const railStart = html.indexOf("How to Book High-Speed Rail");
		const domesticSectionStart = html.indexOf("Domestic Flights Inside China");
		const domesticClaimStart = html.indexOf("Domestic-flight booking with foreign passports");

		assert.ok(snapshotStart >= 0);
		assert.ok(railStart > snapshotStart);
		assert.ok(domesticSectionStart > railStart);
		assert.ok(domesticClaimStart > domesticSectionStart);
		assert.ok(
			!html.slice(snapshotStart, railStart).includes("Domestic-flight booking with foreign passports"),
			"domestic-flight trust metadata must not appear inside the transport snapshot section",
			);
		});

	test("compact-first pages avoid repeated boxed trust cards", async () => {
		const originalFetch = global.fetch;
		global.fetch = async () =>
			Response.json({
				base: "USD",
				date: "2026-03-11",
				rates: {
					CNY: 6.91,
				},
			});

		try {
			const paymentHtml = renderToStaticMarkup(await PaymentPage());
			assert.equal((paymentHtml.match(/data-trust-variant="boxed"/g) ?? []).length, 0);
		} finally {
			global.fetch = originalFetch;
		}

		const flightsHtml = renderToStaticMarkup(FlightsPage());
		const hotelsHtml = renderToStaticMarkup(HotelsPage());
		const internetHtml = renderToStaticMarkup(InternetPage());
		const transportHtml = renderToStaticMarkup(TransportPage());

		assert.equal((flightsHtml.match(/data-trust-variant="boxed"/g) ?? []).length, 0);
		assert.equal((hotelsHtml.match(/data-trust-variant="boxed"/g) ?? []).length, 0);
		assert.equal((internetHtml.match(/data-trust-variant="boxed"/g) ?? []).length, 0);
		assert.equal((transportHtml.match(/data-trust-variant="boxed"/g) ?? []).length, 0);
	});

	test("pages avoid re-listing source urls that are already linked in the section body", async () => {
		const originalFetch = global.fetch;
		global.fetch = async () =>
			Response.json({
				base: "USD",
				date: "2026-03-11",
				rates: {
					CNY: 6.91,
				},
			});

		try {
			const paymentHtml = renderToStaticMarkup(await PaymentPage());
			assert.equal(
				(paymentHtml.match(/People&#x27;s Bank of China: RMB cash acceptance guidance/g) ?? []).length,
				1,
			);
			assert.equal((paymentHtml.match(/Frankfurter USD\/CNY latest endpoint/g) ?? []).length, 0);
		} finally {
			global.fetch = originalFetch;
		}

		const internetHtml = renderToStaticMarkup(InternetPage());
		const esimOptionsStart = internetHtml.indexOf("eSIM Options for China");
		const esimSetupStart = internetHtml.indexOf("eSIM Setup Guide");
		assert.ok(esimOptionsStart >= 0);
		assert.ok(esimSetupStart > esimOptionsStart);
		const esimOptionsHtml = internetHtml.slice(esimOptionsStart, esimSetupStart);

		assert.equal((esimOptionsHtml.match(/Airalo China eSIM plans/g) ?? []).length, 0);
		assert.equal((esimOptionsHtml.match(/Holafly China eSIM plans/g) ?? []).length, 0);
		assert.equal((esimOptionsHtml.match(/Nomad China eSIM plans/g) ?? []).length, 0);
		assert.equal((internetHtml.match(/China Travel Status internet review record NET-BLOCK-2026-03-11/g) ?? []).length, 0);
		assert.equal((internetHtml.match(/China Travel Status local-network availability check batch NET-BLOCK-BATCH-2026-03-11/g) ?? []).length, 0);
		assert.equal((internetHtml.match(/China Travel Status app review record NET-APPS-2026-03-11/g) ?? []).length, 0);
		assert.equal((internetHtml.match(/China Travel Status app availability batch NET-APPS-BATCH-2026-03-11/g) ?? []).length, 0);

		const flightsHtml = renderToStaticMarkup(FlightsPage());
		assert.equal((flightsHtml.match(/Google Flights product page/g) ?? []).length, 0);
		assert.equal((flightsHtml.match(/Skyscanner flights search page/g) ?? []).length, 0);
		assert.equal((flightsHtml.match(/Trip\\.com flights booking page/g) ?? []).length, 0);

		const hotelsHtml = renderToStaticMarkup(HotelsPage());
		assert.equal((hotelsHtml.match(/Trip\\.com hotels booking page/g) ?? []).length, 0);
		assert.equal((hotelsHtml.match(/Booking\\.com China accommodation page/g) ?? []).length, 0);
		assert.equal((hotelsHtml.match(/Agoda China hotels page/g) ?? []).length, 0);
	});
});
