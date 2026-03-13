import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import FlightsPage from "@/app/flights/page";
import HotelsPage from "@/app/hotels/page";
import InternetPage from "@/app/internet/page";
import { flightsContent } from "@/data/flights-content";
import { hotelsContent } from "@/data/hotels-content";
import { internetContent } from "@/data/internet-content";
import PaymentPage from "@/app/payment/page";
import TransportPage from "@/app/transport/page";
import {
	TrustMetadata,
	TrustMetadataGroup,
} from "@/components/content/TrustMetadata";
import {
	type MaintainedTrustMetadata,
	type NonVisaTrustMetadata,
	type TrustVerificationItem,
	recordBackedSource,
	urlBackedSource,
} from "@/data/non-visa-trust";
import {
	paymentContent,
	paymentExchangeRateQuoteTrust,
} from "@/data/payment-content";
import { transportContent } from "@/data/transport-content";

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
	test("payment content separates maintained claims from the live exchange-rate quote", () => {
		assertTrustItem(paymentContent.trust.alipaySetup);
		assertTrustItem(paymentContent.trust.wechatPaySetup);
		assertTrustItem(paymentContent.trust.cashLegalTender);
		assertTrustItem(paymentContent.trust.cashScenarios);
		assertTrustItem(paymentContent.trust.foreignCardAcceptance);
		assertTrustItem(paymentContent.trust.exchangeRateBasis);

		assert.strictEqual(paymentExchangeRateQuoteTrust.kind, "live_quote");
		assert.ok(
			paymentExchangeRateQuoteTrust.sources.length >= 1,
			"live quote must have at least one source",
		);
	});

	test("internet content includes maintained trust metadata for key claims", () => {
		assertTrustItem(internetContent.trust.blockedServices);
		assertTrustItem(internetContent.trust.esimRoaming);
		assertTrustItem(internetContent.trust.esimComparison);
		assertTrustItem(internetContent.trust.topRecommendation);
		assertTrustItem(internetContent.trust.recommendedApps);
	});

	test("transport content includes trust metadata for rail, metro, ride-hailing, taxi, and domestic flights", () => {
		assertTrustItem(transportContent.trust.railBooking);
		assertTrustItem(transportContent.trust.metroAccess);
		assertTrustItem(transportContent.trust.didiSupport);
		assertTrustItem(transportContent.trust.taxiTips);
		assertTrustItem(transportContent.trust.domesticFlights);
	});

	test("flights content includes per-platform trust metadata and section-level guidance", () => {
		for (const platform of flightsContent.platforms) {
			assertTrustItem(platform.trust);
		}

		assertTrustItem(flightsContent.trust.passportSuitability);
		assertTrustItem(flightsContent.trust.directRoutes);
		assertTrustItem(flightsContent.trust.majorAirports);
		assertTrustItem(flightsContent.trust.arrivalGuide);
	});

	test("hotels content includes per-platform trust metadata and foreign-guest policy separation", () => {
		for (const platform of hotelsContent.platforms) {
			assertTrustItem(platform.trust);
		}

		assertTrustItem(hotelsContent.trust.foreignGuestPolicy);
		assertTrustItem(hotelsContent.trust.foreignGuestWarning);
	});

	test("payment page renders a non-empty updatedAt value for the live exchange-rate quote", async () => {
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
			assert.match(html, /Updated at:[\s\S]*2026/);
		} finally {
			global.fetch = originalFetch;
		}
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
		assert.equal((html.match(/<a /g) ?? []).length, 1);
		assert.match(html, /China Travel Status review record TEST-123/);
	});

	test("trust metadata group renders shared sources once for multiple claims", () => {
		const html = renderToStaticMarkup(
			createElement(TrustMetadataGroup, {
				title: null,
				items: [
					{
						label: "Claim A",
						metadata: {
							kind: "maintained",
							sources: [
								urlBackedSource("Shared support page", "https://example.com/support/article"),
								recordBackedSource("China Travel Status review record TEST-SHARED-123"),
							],
							lastVerified: "2026-03-13",
							verificationScope: "platform_rule",
						},
					},
					{
						label: "Claim B",
						metadata: {
							kind: "maintained",
							sources: [
								urlBackedSource("Shared support page", "https://example.com/support/article"),
								recordBackedSource("China Travel Status review record TEST-SHARED-123"),
							],
							lastVerified: "2026-03-13",
							verificationScope: "maintained_practical_guidance",
						},
					},
				],
			}),
		);

		assert.equal((html.match(/Shared support page/g) ?? []).length, 1);
		assert.equal((html.match(/TEST-SHARED-123/g) ?? []).length, 1);
		assert.match(html, /Claim A/);
		assert.match(html, /Claim B/);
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
			assert.equal((paymentHtml.match(/data-trust-variant="boxed"/g) ?? []).length, 1);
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

	test("payment and internet pages do not repeat identical shared-source labels inside grouped sections", async () => {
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
		} finally {
			global.fetch = originalFetch;
		}

		const internetHtml = renderToStaticMarkup(InternetPage());
		const esimOptionsStart = internetHtml.indexOf("eSIM Options for China");
		const esimSetupStart = internetHtml.indexOf("eSIM Setup Guide");
		assert.ok(esimOptionsStart >= 0);
		assert.ok(esimSetupStart > esimOptionsStart);
		const esimOptionsHtml = internetHtml.slice(esimOptionsStart, esimSetupStart);

		assert.equal((esimOptionsHtml.match(/Airalo China eSIM plans/g) ?? []).length, 1);
		assert.equal((esimOptionsHtml.match(/Holafly China eSIM plans/g) ?? []).length, 1);
		assert.equal((esimOptionsHtml.match(/Nomad China eSIM plans/g) ?? []).length, 1);
	});
});
