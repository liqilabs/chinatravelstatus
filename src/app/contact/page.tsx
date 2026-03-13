import type { Metadata } from "next";
import { DetailPageLayout } from "@/components/DetailPageLayout";
import { SectionCard } from "@/components/content/SectionCard";

export const metadata: Metadata = {
	title: "Contact | China Travel Status",
	description:
		"How to contact China Travel Status for corrections, source updates, and trust-related questions.",
	alternates: {
		canonical: "/contact",
	},
};

export default function ContactPage() {
	return (
		<DetailPageLayout backHref="/" backLabel="← Back to home">
			<h1 className="type-h1 text-text-primary">
				Contact
			</h1>

			<SectionCard title="Best Way To Reach Us">
				<p className="type-body text-text-secondary">
					For corrections, source updates, trust questions, or other site-related
					feedback, email the team directly.
				</p>
				<div className="mt-4 rounded-xl border border-border bg-bg-card p-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)] sm:p-5">
					<p className="type-kicker text-text-secondary">
						Contact email
					</p>
					<a
						href="mailto:contact@chinatravelstatus.com"
						className="mt-2 inline-block type-body font-medium text-primary-600 hover:underline"
					>
						contact@chinatravelstatus.com
					</a>
					<p className="mt-3 type-caption text-text-secondary">
						Include the page URL and the official source when you can. That makes
						updates faster and easier to verify.
					</p>
				</div>
			</SectionCard>

			<SectionCard title="What To Include">
				<ul className="space-y-2 type-body text-text-secondary">
					<li>The exact page URL or route where the problem appears</li>
					<li>A short explanation of what looks outdated or incorrect</li>
					<li>The official source link, document, or announcement date</li>
					<li>Whether the issue affects all travelers or only one city or provider</li>
				</ul>
			</SectionCard>

			<SectionCard title="Before You Email">
				<p className="type-body text-text-secondary">
					Prefer official sources over screenshots, social posts, or second-hand
					reports. If your note is based on a city-specific practice, include the
					city, station, airport, hotel, or provider so the update can be scoped
					correctly.
				</p>
			</SectionCard>

			<SectionCard title="What This Inbox Is For">
				<p className="type-body text-text-secondary">
					This inbox is for site content and trust-related feedback. It is not a
					booking service, visa application channel, or official government help
					desk.
				</p>
			</SectionCard>
		</DetailPageLayout>
	);
}
