"use client";

import { useState, useEffect } from "react";
import { countries, countryList, normalizeCountryCode } from "@/data/countries";
import { generateDashboard } from "@/data/rules";
import { getReadiness } from "@/data/readiness";
import { CountryDetector } from "@/components/CountryDetector";
import { VisaSummaryCard } from "@/components/VisaSummaryCard";
import { ReadinessCard } from "@/components/ReadinessCard";

const STORAGE_KEY = "cts-country";

export function HomePage({ detectedCountry }: { detectedCountry: string | null }) {
	// detectedCountry is already validated as a supported country (or null)
	const [selectedCountryCode, setSelectedCountryCode] = useState(
		detectedCountry ?? "us"
	);

	// On mount, check localStorage (higher priority than geo)
	useEffect(() => {
		const stored = localStorage.getItem(STORAGE_KEY);
		if (stored && countries[stored]) {
			setSelectedCountryCode(stored);
		}
	}, []);

	// Resolve to a guaranteed-supported country for all rendering
	const resolvedCode = countries[selectedCountryCode] ? selectedCountryCode : "us";
	const countryData = countries[resolvedCode];
	const dashboard = generateDashboard(countryData);
	const readiness = getReadiness(resolvedCode);

	const handleCountrySelect = (code: string) => {
		const normalized = normalizeCountryCode(code);
		setSelectedCountryCode(normalized);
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
				<CountryDetector
					countries={countryList}
					selectedCode={resolvedCode.toUpperCase()}
					onSelect={handleCountrySelect}
				/>
			</div>

			{/* Block 3: Visa Summary */}
			<div className="mt-4 sm:mt-6">
				<VisaSummaryCard
					verdict={dashboard.verdict}
					badge={dashboard.badge}
					difficulty={dashboard.difficulty}
					methodDescription={dashboard.methodDescription}
					supportingDetail={dashboard.supportingDetail}
					ctaText="View full guide →"
					ctaHref={`/visa/${resolvedCode}`}
				/>
			</div>

			{/* Block 4: Readiness Cards */}
			<div className="mt-4 sm:mt-6 grid grid-cols-1 min-[320px]:grid-cols-2 gap-4">
				<ReadinessCard
					title="Payment"
					status={readiness.payment.status}
					conclusion={readiness.payment.conclusion}
					ctaText="Learn more →"
					ctaHref="/payment"
				/>
				<ReadinessCard
					title="Internet"
					status={readiness.internet.status}
					conclusion={readiness.internet.conclusion}
					ctaText="Learn more →"
					ctaHref="/internet"
				/>
			</div>

			{/* Block 5: Platform Navigation Cards */}
			<div className="mt-4 sm:mt-6 grid grid-cols-1 min-[320px]:grid-cols-2 gap-4">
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
					conclusion="Not all hotels accept foreign guests"
					ctaText="Learn more →"
					ctaHref="/hotels"
				/>
			</div>
		</main>
	);
}
