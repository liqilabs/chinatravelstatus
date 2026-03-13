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
import { getTopCountryGuides, homepageSeoGuideLinks } from "@/data/visa-navigation";

const STORAGE_KEY = "cts-country";
const BEST_TIME_TO_VISIT = "Mar–May, Sep–Nov";
const SOUTHERN_HEMISPHERE_CODES = new Set(["AU", "BR", "NZ", "ZA"]);

type DetectorSource = "geo" | "stored" | "manual" | "none";

function getDetectorLine(
	source: DetectorSource,
	countryName: string | null,
	bestTime: string,
	seasonalNote: string | null,
): string {
	if (!countryName) {
		return "Choose your passport country to see the right China travel status.";
	}

	const suffix = seasonalNote
		? `Best time to visit: ${bestTime}. ${seasonalNote}`
		: `Best time to visit: ${bestTime}.`;

	switch (source) {
		case "geo":
			return `Looks like you're from ${countryName}. ${suffix}`;
		case "stored":
			return `Using your saved country: ${countryName}. ${suffix}`;
		case "manual":
			return `Showing travel status for ${countryName}. ${suffix}`;
		case "none":
			return "Choose your passport country to see the right China travel status.";
	}
}

export function HomePage({
	detectedCountry,
	recentUpdates,
}: {
	detectedCountry: string | null;
	recentUpdates: TravelUpdate[];
}) {
	const topCountryGuides = getTopCountryGuides();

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
	const seasonalNote =
		countryData && SOUTHERN_HEMISPHERE_CODES.has(countryData.code)
			? "China's winter (Dec–Feb) is opposite to your summer."
			: null;
	const detectorLine = getDetectorLine(
		detectorSource,
		countryName,
		BEST_TIME_TO_VISIT,
		seasonalNote,
	);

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
			<h1 className="type-h1 text-text-primary">
				Your guide to visiting China, right now.
			</h1>

			{/* Block 2: Country Detector */}
			<div className="mt-4 sm:mt-6">
				<p className="mb-2 type-caption text-text-secondary">{detectorLine}</p>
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
			<div className="mt-4 sm:mt-6 grid grid-cols-1 gap-3 min-[320px]:grid-cols-2 sm:gap-4">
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
				<p className="mb-3 type-kicker text-text-secondary">
					More Planning
				</p>
				<div className="grid grid-cols-1 gap-3 min-[320px]:grid-cols-2 lg:grid-cols-3 sm:gap-4">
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
					<p className="type-kicker text-text-secondary">
						Recent Updates
					</p>
					<Link href="/updates" className="type-body text-primary-600 hover:underline">
						View archive →
					</Link>
				</div>
				<UpdatesFeed
					items={recentUpdates}
					showRelatedLink={false}
					emptyMessage="No major travel updates were added in the last 30 days."
				/>
			</div>

			<section className="mt-6 scroll-mt-24 sm:mt-8">
				<div className="sm:flex sm:items-center sm:gap-3">
					<h2 className="type-h2 text-text-primary">
						China Entry Guides by Passport
					</h2>
					<div className="mt-2 hidden h-px flex-1 bg-border sm:mt-0 sm:block" />
				</div>
				<p className="mt-4 max-w-2xl type-caption text-text-secondary">
					Use the country guides below when you need a stable, passport-specific entry answer for China.
					The detail pages cover visa-free, transit-only, and regular-visa cases for foreign travelers.
				</p>
				<div className="mt-4 rounded-xl border border-border bg-bg-card p-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)] sm:p-5">
					<div className="flex flex-wrap gap-x-4 gap-y-2">
						{topCountryGuides.map((country) => (
							<Link
								key={country.code}
								href={country.href}
								className="type-body text-primary-600 hover:underline"
							>
								{country.emoji} {country.name}
							</Link>
						))}
						<Link href="/visa" className="type-body font-medium text-primary-600 hover:underline">
							All country guides →
						</Link>
					</div>
					<div className="mt-5 border-t border-border pt-4">
						<p className="mb-3 type-kicker text-text-secondary">
							Core Planning Guides
						</p>
						<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
							{homepageSeoGuideLinks.map((guide) => (
								<Link
									key={guide.href}
									href={guide.href}
									className="rounded-lg border border-border bg-bg-page px-3 py-3 transition-colors hover:border-primary-200"
								>
									<span className="type-body font-medium text-primary-600">
										{guide.label} →
									</span>
									<span className="mt-1 block type-caption text-text-secondary">
										{guide.description}
									</span>
								</Link>
							))}
						</div>
					</div>
				</div>
			</section>
		</main>
	);
}
