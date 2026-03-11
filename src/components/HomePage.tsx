"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { countries, countryList, normalizeCountryCode } from "@/data/countries";
import { generateDashboard } from "@/data/rules";
import { getReadiness } from "@/data/readiness";
import type { TravelUpdate } from "@/data/updates-content";
import { CountryDetector } from "@/components/CountryDetector";
import { VisaSummaryCard } from "@/components/VisaSummaryCard";
import { ReadinessCard } from "@/components/ReadinessCard";
import { UpdatesFeed } from "@/components/UpdatesFeed";

const STORAGE_KEY = "cts-country";
const BEST_TIME_TO_VISIT = "Mar–May, Sep–Nov";
const SOUTHERN_HEMISPHERE_CODES = new Set(["AU", "BR", "NZ", "ZA"]);

type DetectorSource = "geo" | "stored" | "manual" | "none";

function getDetectorSummary(
	source: DetectorSource,
	countryName: string | null,
): string {
	if (!countryName) {
		return "Choose your passport country to see the right China travel status.";
	}

	switch (source) {
		case "geo":
			return `Looks like you're from ${countryName}.`;
		case "stored":
			return `Showing your saved country: ${countryName}.`;
		case "manual":
			return `Showing travel status for ${countryName}.`;
		case "none":
			return "Choose your passport country to see the right China travel status.";
	}
}

function getDetectorDetail(source: DetectorSource): string {
	switch (source) {
		case "geo":
			return `Best time to visit: ${BEST_TIME_TO_VISIT}.`;
		case "stored":
			return `Best time to visit: ${BEST_TIME_TO_VISIT}.`;
		case "manual":
			return `Best time to visit: ${BEST_TIME_TO_VISIT}.`;
		case "none":
			return "We couldn't reliably detect your location.";
	}
}

export function HomePage({
	detectedCountry,
	recentUpdates,
}: {
	detectedCountry: string | null;
	recentUpdates: TravelUpdate[];
}) {
	// detectedCountry is already validated as a supported country (or null)
	const [selectedCountryCode, setSelectedCountryCode] = useState<string | null>(
		detectedCountry
	);
	const [detectorSource, setDetectorSource] = useState<DetectorSource>(
		detectedCountry ? "geo" : "none"
	);

	// On mount, check localStorage (higher priority than geo)
	useEffect(() => {
		const stored = localStorage.getItem(STORAGE_KEY);
		const normalized = stored ? normalizeCountryCode(stored) : null;
		if (normalized && countries[normalized]) {
			setSelectedCountryCode(normalized);
			setDetectorSource("stored");
		}
	}, []);

	const hasCountrySelection =
		selectedCountryCode !== null && Boolean(countries[selectedCountryCode]);
	const countryData = hasCountrySelection ? countries[selectedCountryCode] : null;
	const dashboard = countryData ? generateDashboard(countryData) : null;
	const readiness = countryData ? getReadiness(countryData.code) : null;
	const countryName = countryData?.name ?? null;
	const detectorSummary = getDetectorSummary(detectorSource, countryName);
	const detectorDetail = getDetectorDetail(detectorSource);
	const seasonalNote =
		countryData && SOUTHERN_HEMISPHERE_CODES.has(countryData.code)
			? "China's winter (Dec–Feb) is opposite to your summer."
			: null;
	const detectorMetaLine =
		countryData && detectorSource !== "none"
			? seasonalNote
				? `${detectorDetail} ${seasonalNote}`
				: detectorDetail
			: detectorDetail;

	const handleCountrySelect = (code: string) => {
		const normalized = normalizeCountryCode(code);
		if (!countries[normalized]) return;

		setSelectedCountryCode(normalized);
		setDetectorSource("manual");
		localStorage.setItem(STORAGE_KEY, normalized);
	};

	return (
		<main className="mx-auto max-w-3xl px-4 sm:px-6 py-8 sm:py-12">
			{/* Block 1: Headline */}
			<h1 className="text-2xl sm:text-[32px] font-bold leading-tight text-text-primary">
				Your guide to visiting China, right now.
			</h1>

			{/* Block 2: Country Detector */}
			<div className="mt-4 sm:mt-6">
				<div className="mb-2">
					<p className="text-sm font-medium text-text-primary">{detectorSummary}</p>
					<p className="mt-1 text-[13px] text-text-secondary">{detectorMetaLine}</p>
				</div>
				<CountryDetector
					countries={countryList}
					selectedCode={countryData?.code ?? null}
					onSelect={handleCountrySelect}
				/>
			</div>

			{/* Block 3: Visa Summary */}
			<div className="mt-4 sm:mt-6">
				<VisaSummaryCard
					verdict={
						dashboard?.verdict ?? "Choose your country to see entry status"
					}
					badge={dashboard?.badge ?? "Select country"}
					difficulty={dashboard?.difficulty ?? "neutral"}
					methodDescription={
						dashboard?.methodDescription ??
						"Pick your passport country above to see the best entry method."
					}
					supportingDetail={
						dashboard?.supportingDetail ??
						"Visa-free, transit, and visa-required rules depend on your passport."
					}
					ctaText={countryData ? "View full guide →" : "Select a country above"}
					ctaHref={countryData ? `/visa/${countryData.code.toLowerCase()}` : undefined}
				/>
			</div>

			{/* Block 4: Readiness Cards */}
			<div className="mt-4 sm:mt-6 grid grid-cols-1 min-[320px]:grid-cols-2 gap-4">
				<ReadinessCard
					title="Payment"
					status={readiness?.payment.status ?? "caution"}
					conclusion={
						readiness?.payment.conclusion ??
						"Choose your country to see the right payment setup advice."
					}
					ctaText="Learn more →"
					ctaHref="/payment"
				/>
				<ReadinessCard
					title="Internet"
					status={readiness?.internet.status ?? "caution"}
					conclusion={
						readiness?.internet.conclusion ??
						"Choose your country to see the safest connectivity setup before arrival."
					}
					ctaText="Learn more →"
					ctaHref="/internet"
				/>
			</div>

			{/* Block 5: Platform Navigation Cards */}
			<div className="mt-6 sm:mt-8">
				<p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-text-secondary">
					More Planning
				</p>
				<div className="grid grid-cols-1 min-[320px]:grid-cols-2 lg:grid-cols-3 gap-4">
					<ReadinessCard
						title="Flights"
						status="ready"
						conclusion="Compare on Google Flights, Skyscanner, Trip.com"
						ctaText="Learn more →"
						ctaHref="/flights"
					/>
					<ReadinessCard
						title="Hotels"
						status="caution"
						conclusion="Some properties still struggle with foreign-passport check-in"
						ctaText="Learn more →"
						ctaHref="/hotels"
					/>
					<ReadinessCard
						title="Transport"
						status="ready"
						conclusion="12306, metro QR, and DiDi work well for most foreign visitors"
						ctaText="Learn more →"
						ctaHref="/transport"
					/>
				</div>
			</div>

			<div className="mt-6 sm:mt-8">
				<div className="mb-3 flex items-center justify-between gap-3">
					<p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-text-secondary">
						Recent Updates
					</p>
					<Link href="/updates" className="text-sm text-primary-600 hover:underline">
						View archive →
					</Link>
				</div>
				<UpdatesFeed
					items={recentUpdates}
					showRelatedLink={false}
					emptyMessage="No major travel updates were added in the last 30 days."
				/>
			</div>
		</main>
	);
}
