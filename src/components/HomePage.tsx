"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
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

const storageListeners = new Set<() => void>();

function readStoredCountry(): string | null {
	try {
		return window.localStorage.getItem(STORAGE_KEY);
	} catch {
		return null;
	}
}

function getStoredCountrySnapshot(): string | null {
	const stored = readStoredCountry();
	const normalized = stored ? normalizeCountryCode(stored) : null;
	return normalized && countries[normalized] ? normalized : null;
}

function getServerCountrySnapshot(): string | null {
	return null;
}

function subscribeStoredCountry(listener: () => void): () => void {
	storageListeners.add(listener);
	const handleStorage = (event: StorageEvent) => {
		if (event.key === null || event.key === STORAGE_KEY) {
			listener();
		}
	};
	window.addEventListener("storage", handleStorage);
	return () => {
		storageListeners.delete(listener);
		window.removeEventListener("storage", handleStorage);
	};
}

function writeStoredCountry(code: string): void {
	try {
		window.localStorage.setItem(STORAGE_KEY, code);
	} catch {
		// Ignore storage errors in restricted browsing modes.
	}
	for (const listener of storageListeners) {
		listener();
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
	const storedCountry = useSyncExternalStore(
		subscribeStoredCountry,
		getStoredCountrySnapshot,
		getServerCountrySnapshot,
	);
	const [manualCountryCode, setManualCountryCode] = useState<string | null>(null);

	// Priority: manual selection in session > saved localStorage choice > detected geo country > none
	const selectedCountryCode = manualCountryCode ?? storedCountry ?? detectedCountry;
	const detectorSource: DetectorSource = manualCountryCode
		? "manual"
		: storedCountry
			? "stored"
			: detectedCountry
				? "geo"
				: "none";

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

		setManualCountryCode(normalized);
		writeStoredCountry(normalized);
	};

	return (
		<main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
			<section className="cts-stage rounded-[28px] px-4 py-5 sm:px-6 sm:py-7">
				<div className="cts-stage-glow" aria-hidden="true" />
				<div className="relative">
					{/* Block 1: Headline */}
					<h1 className="max-w-[12ch] type-h1 text-balance text-text-primary sm:max-w-[14ch]">
						Your guide to visiting China, right now.
					</h1>

					{/* Block 2: Country Detector */}
					<div className="relative z-20 mt-4 sm:mt-6">
						<div className="rounded-2xl border border-white/70 bg-white/60 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-sm">
							<p className="mb-3 type-caption text-text-secondary">{detectorLine}</p>
							<CountryDetector
								countries={countryList}
								selectedCode={countryData?.code ?? null}
								onSelect={handleCountrySelect}
							/>
						</div>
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
					<div className="mt-4 grid grid-cols-1 gap-3 min-[320px]:grid-cols-2 sm:mt-5 sm:gap-4">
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
				</div>
			</section>

			{/* Block 5: Platform Navigation Cards */}
			<section className="cts-panel mt-6 rounded-[28px] p-4 sm:mt-8 sm:p-6">
				<div className="flex items-center justify-between gap-3">
					<div>
						<p className="type-kicker text-text-secondary">More Planning</p>
						<h2 className="mt-1 type-h2 text-text-primary">
							Keep the rest of the trip simple
						</h2>
					</div>
				</div>
				<div className="mt-4 grid grid-cols-1 gap-3 min-[320px]:grid-cols-2 lg:grid-cols-3 sm:gap-4">
					<ReadinessCard
						title="Flights"
						status="ready"
						conclusion="Compare on Google Flights, Skyscanner, and Trip.com before booking."
						ctaText="Learn more →"
						ctaHref="/flights"
					/>
					<ReadinessCard
						title="Hotels"
						status="caution"
						conclusion="Check foreign-passport acceptance early instead of assuming every listing can host you."
						ctaText="Learn more →"
						ctaHref="/hotels"
					/>
					<ReadinessCard
						title="Transport"
						status="ready"
						conclusion="12306, metro QR, and DiDi cover most intercity and urban travel with minimal friction."
						ctaText="Learn more →"
						ctaHref="/transport"
					/>
				</div>
			</section>

			<section className="cts-panel mt-6 rounded-[28px] p-4 sm:mt-8 sm:p-6">
				<div className="mb-4 flex items-center justify-between gap-3">
					<div>
						<p className="type-kicker text-text-secondary">Recent Updates</p>
						<h2 className="mt-1 type-h2 text-text-primary">
							What changed recently
						</h2>
					</div>
					<Link
						href="/updates"
						className="group inline-flex items-center gap-1 rounded-full border border-primary-200 bg-primary-50 px-3 py-2 type-caption font-semibold text-primary-700 transition-colors hover:border-primary-600/40 hover:bg-white"
					>
						View archive
						<span className="cts-link-arrow" aria-hidden="true">→</span>
					</Link>
				</div>
				<UpdatesFeed
					items={recentUpdates}
					showRelatedLink={false}
					emptyMessage="No major travel updates were added in the last 30 days."
				/>
			</section>

			<section className="cts-panel mt-6 scroll-mt-24 rounded-[28px] p-4 sm:mt-8 sm:p-6">
				<div className="sm:flex sm:items-center sm:gap-3">
					<div>
						<p className="type-kicker text-text-secondary">Passport Guides</p>
						<h2 className="mt-1 type-h2 text-text-primary">
							China entry guides by passport
						</h2>
					</div>
					<div className="mt-3 hidden h-px flex-1 bg-border sm:mt-0 sm:block" />
				</div>
				<p className="mt-4 max-w-2xl type-body text-text-secondary">
					Use the country guides below when you need a stable, passport-specific entry answer for China.
					Each guide keeps the quick verdict, best entry method, and full conditions in one place.
				</p>
				<div className="mt-5 flex flex-wrap gap-2.5">
					{topCountryGuides.map((country) => (
						<Link
							key={country.code}
							href={country.href}
							className="group inline-flex items-center gap-1 rounded-full border border-border bg-white px-3 py-2 type-body text-text-primary shadow-sm transition-colors hover:border-primary-200 hover:text-primary-700"
						>
							<span>{country.emoji}</span>
							<span>{country.name}</span>
						</Link>
					))}
					<Link
						href="/visa"
						className="group inline-flex items-center gap-1 rounded-full border border-primary-200 bg-primary-50 px-3 py-2 type-body font-medium text-primary-700 transition-colors hover:border-primary-600/40 hover:bg-white"
					>
						All country guides
						<span className="cts-link-arrow" aria-hidden="true">→</span>
					</Link>
				</div>
				<div className="mt-6 border-t border-border pt-5">
					<p className="mb-3 type-kicker text-text-secondary">Core Planning Guides</p>
					<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
						{homepageSeoGuideLinks.map((guide) => (
							<Link
								key={guide.href}
								href={guide.href}
								className="group rounded-[20px] border border-border bg-white px-4 py-4 shadow-sm transition-colors hover:border-primary-200"
							>
								<span className="inline-flex items-center gap-1 type-body font-medium text-primary-700">
									{guide.label}
									<span className="cts-link-arrow" aria-hidden="true">→</span>
								</span>
								<span className="mt-2 block type-caption text-text-secondary">
									{guide.description}
								</span>
							</Link>
						))}
					</div>
				</div>
			</section>
		</main>
	);
}
