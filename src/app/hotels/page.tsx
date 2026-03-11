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
			<h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
				Hotels in China: What Foreign Tourists Need to Know
			</h1>

			<div className="rounded-lg border border-status-amber bg-amber-50 p-4">
				<p className="text-sm font-medium text-text-primary">
					⚠ Important Notice
				</p>
				<p className="mt-1 text-sm text-text-secondary">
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

			<SectionCard title="Hotel Types & Foreign Guest Policy">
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

			<FaqSection faq={hotelsContent.faq} />
		</DetailPageLayout>
	);
}
