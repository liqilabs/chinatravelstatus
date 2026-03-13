import type { Metadata } from "next";
import { DetailPageLayout } from "@/components/DetailPageLayout";
import { SectionCard } from "@/components/content/SectionCard";

export const metadata: Metadata = {
	title: "Contact | China Travel Status",
	description:
		"How to send corrections or source updates to China Travel Status.",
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

			<SectionCard title="Corrections And Updates">
				<p className="type-body text-text-secondary">
					If you spot outdated guidance, broken links, or a source that should be
					updated, send it through the project issue tracker. Include the page
					URL, what looks wrong, and the official source if you have one.
				</p>
				<p className="mt-4 type-body">
					<a
						href="https://github.com/liqiorg/chinatravelstatus/issues"
						target="_blank"
						rel="noopener noreferrer"
						className="text-primary-600 hover:underline"
					>
						Open the issue tracker →
					</a>
				</p>
			</SectionCard>

			<SectionCard title="What Helps Most">
				<ul className="space-y-2 type-body text-text-secondary">
					<li>The exact page URL or route where the problem appears</li>
					<li>A short explanation of what looks outdated or incorrect</li>
					<li>The official source link, document, or announcement date</li>
					<li>Whether the issue affects all travelers or only one city or provider</li>
				</ul>
			</SectionCard>

			<SectionCard title="Before You Send A Correction">
				<p className="type-body text-text-secondary">
					Prefer official sources over screenshots, social posts, or second-hand
					reports. If your report is based on a city-specific practice, include
					the city, station, airport, or provider so the update can be scoped
					correctly.
				</p>
			</SectionCard>
		</DetailPageLayout>
	);
}
