import type { Metadata } from "next";
import { hotelsContent } from "@/data/hotels-content";
import { DetailPageLayout } from "@/components/DetailPageLayout";
import { SectionCard } from "@/components/content/SectionCard";
import { StepList } from "@/components/content/StepList";
import { ComparisonTable } from "@/components/content/ComparisonTable";
import { FaqSection } from "@/components/visa/FaqSection";
import { faqPageJsonLd } from "@/lib/jsonld";
import { BrandLogo } from "@/components/BrandLogo";

export const metadata: Metadata = {
	title: "Hotels in China — Foreign Guest Guide & Booking Tips | China Travel Status",
	description:
		"Which hotels accept foreign guests in China, how to check in, and where to book. Important tips for international travelers.",
};

export default function HotelsPage() {
	return (
		<DetailPageLayout>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: faqPageJsonLd(hotelsContent.faq) }}
			/>
			<h1 className="type-h1 text-text-primary">
				Hotels in China: What Foreign Tourists Need to Know
			</h1>

			<div className="rounded-xl border border-status-amber bg-bg-card px-4 py-3">
				<p className="mb-2 type-caption font-semibold text-status-amber">Quick Answer</p>
				<ul className="space-y-1">
					{hotelsContent.quickAnswer.map((tip) => (
						<li key={tip} className="type-body flex gap-2 text-text-primary">
							<span className="shrink-0 text-status-amber">→</span>
							{tip}
						</li>
					))}
				</ul>
				<p className="mt-3 type-caption text-text-secondary">
					{hotelsContent.foreignGuestWarning}
				</p>
			</div>

			<SectionCard title="Where to Book">
				<div className="space-y-3">
					{hotelsContent.platforms.map((p) => (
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
						</div>
					))}
				</div>
			</SectionCard>

			<SectionCard title="Hotel Types & Foreign Passport Check-in">
				<ComparisonTable
					headers={["Type", "Foreign-Friendly", "Price", "Notes"]}
					rows={hotelsContent.hotelTypes.map((h) => [
						h.type,
						h.foreignFriendly,
						h.priceRange,
						h.notes,
					])}
				/>
			</SectionCard>

			<SectionCard title="Check-in Guide">
				<StepList steps={hotelsContent.checkInGuide} />
			</SectionCard>

			<SectionCard title="Budget Stays & Airbnb">
				<div className="space-y-3">
					{hotelsContent.budgetStays.map((item) => (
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

			<SectionCard title="Tipping in China">
				<p className="type-body text-text-secondary">{hotelsContent.tippingNote}</p>
			</SectionCard>

			<FaqSection faq={hotelsContent.faq} />
		</DetailPageLayout>
	);
}
