import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { flightsContent } from "@/data/flights-content";
import { hotelsContent } from "@/data/hotels-content";
import { internetContent } from "@/data/internet-content";
import PaymentPage from "@/app/payment/page";
import TransportPage from "@/app/transport/page";
import {
	type MaintainedTrustMetadata,
	type NonVisaTrustMetadata,
	type TrustVerificationItem,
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
			(source) =>
				Boolean(source.url) ||
				/source page|record|batch|endpoint/i.test(source.label),
		),
		`${item.label}: every source must have a concrete URL or a traceable maintenance identifier`,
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
});
