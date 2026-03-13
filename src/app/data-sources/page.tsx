import type { Metadata } from "next";
import Link from "next/link";
import { DetailPageLayout } from "@/components/DetailPageLayout";
import { SectionCard } from "@/components/content/SectionCard";

export const metadata: Metadata = {
	title: "Data Sources | China Travel Status",
	description:
		"How China Travel Status uses official and verified sources for visa, payment, internet, transport, and travel updates.",
	alternates: {
		canonical: "/data-sources",
	},
};

export default function DataSourcesPage() {
	return (
		<DetailPageLayout backHref="/" backLabel="← Back to home">
			<h1 className="type-h1 text-text-primary">
				Data Sources
			</h1>

			<SectionCard title="Source Approach">
				<p className="type-body text-text-secondary">
					The site prefers official Chinese government, ministry, railway,
					airline, metro, telecom, and payment-provider sources wherever
					possible. Travel-facing policy changes are added as structured content,
					not as open-ended blog posts.
				</p>
			</SectionCard>

			<SectionCard title="Source Categories">
				<ul className="space-y-2 type-body text-text-secondary">
					<li>
						Visa and entry: Chinese government, immigration, embassy, and
						consular sources
					</li>
					<li>
						Payment and internet: official provider documentation and traveler
						service guidance
					</li>
					<li>
						Transport: railway, airline, metro, airport, and city-government
						traveler information
					</li>
					<li>
						Updates: official announcements first, with verified government-backed
						reporting only when it materially affects trip planning
					</li>
				</ul>
			</SectionCard>

			<SectionCard title="What You Can Verify">
				<ul className="space-y-2 type-body text-text-secondary">
					<li>
						Visa detail pages list official sources and a last-verified date for
						each supported country.
					</li>
					<li>
						Payment, internet, transport, flights, and hotels detail pages now
						show source metadata on selected high-value claims rather than every
						row. When shown, maintained guidance uses sources, last-verified
						date, and scope.
					</li>
					<li>
						The updates archive explains when items are based on official
						announcements or government-backed reporting that affects travel
						planning.
					</li>
					<li>
						Transport, payment, and internet pages summarize traveler-facing
						options and should still be cross-checked before departure.
					</li>
				</ul>
				<p className="mt-4 type-body text-text-secondary">
					See the live archive on{" "}
					<Link href="/updates" className="text-primary-600 hover:underline">
						/updates
					</Link>{" "}
					and country-level source attribution on each visa detail page.
				</p>
			</SectionCard>

			<SectionCard title="Verification Limits">
				<p className="type-body text-text-secondary">
					Even when a page is maintained and sourced, traveler-facing conditions
					can still change quickly. Payment acceptance, metro gate support,
					airline handling, and local enforcement can vary by city, port, or
					provider. Treat this site as structured planning guidance, not the last
					word before departure.
				</p>
			</SectionCard>
		</DetailPageLayout>
	);
}
