import type { Metadata } from "next";
import { flightsContent } from "@/data/flights-content";
import { DetailPageLayout } from "@/components/DetailPageLayout";
import { SectionCard } from "@/components/content/SectionCard";
import { ComparisonTable } from "@/components/content/ComparisonTable";
import { FaqSection } from "@/components/visa/FaqSection";
import { faqPageJsonLd } from "@/lib/jsonld";
import { BrandLogo } from "@/components/BrandLogo";

export const metadata: Metadata = {
	title: "Flights to China — Booking Guide & Tips | China Travel Status",
	description:
		"Compare flight platforms, find the best fares, and learn which airports to fly into when visiting China.",
};

export default function FlightsPage() {
	return (
		<DetailPageLayout>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: faqPageJsonLd(flightsContent.faq) }}
			/>
			<h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
				Flights to China: Where to Book & What to Know
			</h1>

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
								className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:underline"
							>
								{p.domain && <BrandLogo domain={p.domain} name={p.name} size={20} />}
								{p.name} →
							</a>
							<p className="mt-1 text-sm text-text-secondary">
								{p.description}
							</p>
						</div>
					))}
				</div>
			</SectionCard>

			<SectionCard title="Booking Tips">
				<ul className="space-y-2">
					{flightsContent.bookingTips.map((tip) => (
						<li key={tip} className="flex gap-2 text-sm text-text-primary">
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
			</SectionCard>

			<FaqSection faq={flightsContent.faq} />
		</DetailPageLayout>
	);
}
