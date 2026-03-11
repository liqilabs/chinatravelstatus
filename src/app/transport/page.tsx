import type { Metadata } from "next";
import Link from "next/link";
import { transportContent } from "@/data/transport-content";
import { DetailPageLayout } from "@/components/DetailPageLayout";
import { SectionCard } from "@/components/content/SectionCard";
import { StatusGrid } from "@/components/content/StatusGrid";
import { StepList } from "@/components/content/StepList";
import { ComparisonTable } from "@/components/content/ComparisonTable";
import { FaqSection } from "@/components/visa/FaqSection";
import { faqPageJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
	title: "Transport in China — Trains, Metro & DiDi Guide | China Travel Status",
	description:
		"How foreigners can use high-speed rail, city metro, DiDi, taxis, and domestic flights in China.",
};

export default function TransportPage() {
	return (
		<DetailPageLayout>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: faqPageJsonLd(transportContent.faq) }}
			/>
			<h1 className="type-h1 text-text-primary">
				Transport in China: How Foreign Visitors Move Around
			</h1>

			<div className="rounded-xl border border-primary-600 bg-primary-50 px-4 py-3">
				<p className="mb-2 type-caption font-semibold text-primary-700">Quick Answer</p>
				<ul className="space-y-1">
					{transportContent.quickAnswer.map((tip) => (
						<li key={tip} className="type-body flex gap-2 text-text-primary">
							<span className="shrink-0 text-primary-600">→</span>
							{tip}
						</li>
					))}
				</ul>
			</div>

			<SectionCard title="Transport Snapshot">
				<StatusGrid items={transportContent.statusOverview} />
			</SectionCard>

			<SectionCard title="How to Book High-Speed Rail">
				<StepList steps={transportContent.railBookingSteps} />
			</SectionCard>

			<SectionCard title="Metro in Major Cities">
				<p className="mb-3 type-body text-text-secondary">
					Payment and ticket options vary by city. Check the local metro system
					for the most current foreign-card, QR, or ticket-machine support.
				</p>
				<ComparisonTable
					headers={["City", "Common options", "Notes"]}
					rows={transportContent.metroCities.map((city) => [
						city.city,
						city.commonOptions,
						city.notes,
					])}
				/>
			</SectionCard>

			<SectionCard title="DiDi and Taxis">
				<div className="space-y-3">
					{transportContent.rideHailing.map((item) => (
						<div
							key={item.name}
							className="rounded-lg border border-border bg-bg-card p-3"
						>
							<p className="type-body font-medium text-text-primary">{item.name}</p>
							<p className="mt-1 type-body text-text-secondary">
								{item.description}
							</p>
						</div>
					))}
				</div>
			</SectionCard>

			<SectionCard title="Airport Transfers">
				<div className="space-y-3">
					{transportContent.airportTransfers.map((item) => (
						<div
							key={item.title}
							className="rounded-lg border border-border bg-bg-card p-3"
						>
							<p className="type-body font-medium text-text-primary">{item.title}</p>
							<p className="mt-1 type-body text-text-secondary">
								{item.description}
							</p>
						</div>
					))}
				</div>
			</SectionCard>

			<SectionCard title="Practical Tips">
				<ul className="space-y-2">
					{transportContent.practicalTips.map((tip) => (
						<li key={tip} className="type-body flex gap-2 text-text-primary">
							<span className="shrink-0 text-text-secondary">•</span>
							{tip}
						</li>
					))}
				</ul>
			</SectionCard>

			<SectionCard title="Related Guides">
				<div className="type-body flex flex-wrap gap-x-4 gap-y-2">
					<Link href="/payment" className="text-primary-600 hover:underline">
						Payment guide →
					</Link>
					<Link href="/internet" className="text-primary-600 hover:underline">
						Internet guide →
					</Link>
					<Link href="/flights" className="text-primary-600 hover:underline">
						Flights guide →
					</Link>
					<Link href="/hotels" className="text-primary-600 hover:underline">
						Hotels guide →
					</Link>
				</div>
			</SectionCard>

			<FaqSection faq={transportContent.faq} />
		</DetailPageLayout>
	);
}
