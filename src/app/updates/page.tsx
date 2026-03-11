import type { Metadata } from "next";
import Link from "next/link";
import { DetailPageLayout } from "@/components/DetailPageLayout";
import { SectionCard } from "@/components/content/SectionCard";
import { FaqSection } from "@/components/visa/FaqSection";
import { UpdatesFeed } from "@/components/UpdatesFeed";
import { faqPageJsonLd } from "@/lib/jsonld";
import { getRecentUpdates, travelUpdates, updatesFaq } from "@/data/updates-content";

export const revalidate = 86400;

export const metadata: Metadata = {
	title: "China Travel Updates — Policy & Service Archive | China Travel Status",
	description:
		"Chronological archive of policy and traveler-service updates that affect foreigners traveling to China.",
};

export default function UpdatesPage() {
	const recentUpdates = getRecentUpdates(30);

	return (
		<DetailPageLayout>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: faqPageJsonLd(updatesFaq) }}
			/>
			<h1 className="type-h1 text-text-primary">
				China Travel Policy & Service Updates
			</h1>

			<div className="rounded-xl border border-primary-600 bg-primary-50 px-4 py-3">
				<p className="mb-2 type-caption font-semibold text-primary-700">What this page is</p>
				<ul className="space-y-1">
					<li className="type-body flex gap-2 text-text-primary">
						<span className="shrink-0 text-primary-600">→</span>
						A chronological feed of travel-relevant policy and operational service changes.
					</li>
					<li className="type-body flex gap-2 text-text-primary">
						<span className="shrink-0 text-primary-600">→</span>
						Focused on entry, payment, internet, and transport changes that affect foreign visitors.
					</li>
					<li className="type-body flex gap-2 text-text-primary">
						<span className="shrink-0 text-primary-600">→</span>
						Linked back to the most relevant guide so the impact is clear.
					</li>
				</ul>
			</div>

			<SectionCard title="Last 30 Days">
				<UpdatesFeed
					items={recentUpdates}
					emptyMessage="No major travel updates were added in the last 30 days. Check the archive below for older entries."
				/>
			</SectionCard>

			<SectionCard title="Archive">
				<UpdatesFeed items={travelUpdates} />
			</SectionCard>

			<SectionCard title="Related Guides">
				<div className="type-body flex flex-wrap gap-x-4 gap-y-2">
					<Link href="/" className="text-primary-600 hover:underline">
						Home dashboard →
					</Link>
					<Link href="/transport" className="text-primary-600 hover:underline">
						Transport guide →
					</Link>
					<Link href="/payment" className="text-primary-600 hover:underline">
						Payment guide →
					</Link>
					<Link href="/internet" className="text-primary-600 hover:underline">
						Internet guide →
					</Link>
				</div>
			</SectionCard>

			<FaqSection faq={updatesFaq} />
		</DetailPageLayout>
	);
}
