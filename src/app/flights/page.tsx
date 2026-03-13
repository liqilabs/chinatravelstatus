import type { Metadata } from "next";
import { flightsContent } from "@/data/flights-content";
import { DetailPageLayout } from "@/components/DetailPageLayout";
import { IntroCallout } from "@/components/content/IntroCallout";
import { SectionCard } from "@/components/content/SectionCard";
import { ComparisonTable } from "@/components/content/ComparisonTable";
import { StepList } from "@/components/content/StepList";
import { TrustMetadata } from "@/components/content/TrustMetadata";
import { FaqSection } from "@/components/visa/FaqSection";
import { faqPageJsonLd } from "@/lib/jsonld";
import { BrandLogo } from "@/components/BrandLogo";

export const metadata: Metadata = {
	title: "Flights to China — Booking Guide & Tips | China Travel Status",
	description:
		"Compare flight platforms, find the best fares, and learn which airports to fly into when visiting China.",
	alternates: {
		canonical: "/flights",
	},
};

export default function FlightsPage() {
	return (
		<DetailPageLayout>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: faqPageJsonLd(flightsContent.faq) }}
			/>
			<h1 className="type-h1 text-text-primary">
				Flights to China: Where to Book & What to Know
			</h1>

			<IntroCallout title="Quick answer" items={flightsContent.quickAnswer} />

			<SectionCard title="Where to Compare & Book">
				<div className="space-y-3">
					{flightsContent.platforms.map((p) => (
						<div
							key={p.name}
							className="rounded-lg border border-border bg-bg-card p-3"
						>
							<a
								href={p.url}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 type-body font-medium text-primary-600 hover:underline"
							>
								{p.domain && <BrandLogo domain={p.domain} name={p.name} size={20} />}
								{p.name} →
							</a>
							<p className="mt-1 type-body text-text-secondary">
								{p.description}
							</p>
							<TrustMetadata
								metadata={p.trust.metadata}
								claimLabel={p.trust.label}
								title={null}
							/>
						</div>
					))}
				</div>
				<TrustMetadata
					metadata={flightsContent.trust.passportSuitability.metadata}
					claimLabel={flightsContent.trust.passportSuitability.label}
				/>
			</SectionCard>

			<SectionCard title="Direct Routes from Major Regions">
				<div className="space-y-3">
					{flightsContent.directRoutes.map((r) => (
						<div
							key={r.region}
							className="rounded-lg border border-border bg-bg-card p-3"
						>
							<div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
								<span className="type-body font-medium text-text-primary">{r.region}</span>
								<span className="type-caption text-text-secondary">→ {r.destinations}</span>
							</div>
							<p className="mt-1 type-caption text-text-secondary">{r.examples}</p>
							<p className="mt-1 type-body text-text-secondary">{r.note}</p>
						</div>
					))}
				</div>
				<TrustMetadata
					metadata={flightsContent.trust.directRoutes.metadata}
					claimLabel={flightsContent.trust.directRoutes.label}
				/>
			</SectionCard>

			<SectionCard title="Airlines">
				<div className="space-y-3">
					{flightsContent.airlines.map((a) => (
						<div
							key={a.name}
							className="rounded-lg border border-border bg-bg-card p-3"
						>
							<div className="flex items-center gap-2">
								{a.domain && <BrandLogo domain={a.domain} name={a.name} size={20} />}
								<span className="type-body font-medium text-text-primary">{a.name}</span>
								<span className="type-badge rounded bg-primary-50 px-1.5 py-0.5 text-primary-600">
									{a.type}
								</span>
							</div>
							<p className="mt-1 type-body text-text-secondary">{a.description}</p>
						</div>
					))}
				</div>
			</SectionCard>

			<SectionCard title="Booking Tips">
				<ul className="space-y-2">
					{flightsContent.bookingTips.map((tip) => (
						<li key={tip} className="type-body flex gap-2 text-text-primary">
							<span className="text-text-secondary shrink-0">•</span>
							{tip}
						</li>
					))}
				</ul>
			</SectionCard>

			<SectionCard title="Major Airports">
				<ComparisonTable
					headers={["City", "Airports", "Hub"]}
					rows={flightsContent.majorAirports.map((a) => [
						a.city,
						a.airports,
						a.hub,
					])}
				/>
				<div className="mt-3 space-y-1">
					{flightsContent.majorAirports.filter(a => a.note).map((a) => (
						<p key={a.city} className="type-caption text-text-secondary">
							<span className="font-medium">{a.city}:</span> {a.note}
						</p>
					))}
				</div>
				<TrustMetadata
					metadata={flightsContent.trust.majorAirports.metadata}
					claimLabel={flightsContent.trust.majorAirports.label}
				/>
			</SectionCard>

			<SectionCard title="Arriving at the Airport">
				<StepList steps={flightsContent.arrivalGuide} />
				<TrustMetadata
					metadata={flightsContent.trust.arrivalGuide.metadata}
					claimLabel={flightsContent.trust.arrivalGuide.label}
				/>
			</SectionCard>

			<FaqSection faq={flightsContent.faq} />
		</DetailPageLayout>
	);
}
