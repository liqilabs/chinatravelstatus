import type { Metadata } from "next";
import Link from "next/link";
import { DetailPageLayout } from "@/components/DetailPageLayout";
import { SectionCard } from "@/components/content/SectionCard";

export const metadata: Metadata = {
	title: "About China Travel Status",
	description:
		"About China Travel Status and how the site helps foreign visitors plan entry, payment, internet, and transport in China.",
};

export default function AboutPage() {
	return (
		<DetailPageLayout backHref="/" backLabel="← Back to home">
			<h1 className="text-2xl font-bold text-text-primary sm:text-3xl">
				About China Travel Status
			</h1>

			<SectionCard title="What This Site Is">
				<p className="text-sm leading-6 text-text-secondary">
					China Travel Status is a structured dashboard for foreign visitors who
					need quick, practical answers about entering China, paying, staying
					connected, and moving around. It is designed for decision support, not
					long-form travel blogging.
				</p>
			</SectionCard>

			<SectionCard title="What It Covers">
				<ul className="space-y-2 text-sm text-text-secondary">
					<li>Entry and visa pathways by passport country</li>
					<li>Payment setup and foreign-card readiness</li>
					<li>Internet access, roaming, eSIM, and app access guidance</li>
					<li>Flights, hotels, transport, and policy updates that affect trips</li>
				</ul>
			</SectionCard>

			<SectionCard title="How To Use It">
				<p className="text-sm leading-6 text-text-secondary">
					Start with your passport country on the homepage. The site then points
					you to the most relevant entry verdict, readiness guidance, and detail
					pages for payment, internet, flights, hotels, transport, and updates.
				</p>
			</SectionCard>

			<SectionCard title="What It Is Not">
				<p className="text-sm leading-6 text-text-secondary">
					This site is not a booking engine, legal service, or government portal.
					It summarizes traveler-facing status and still expects users to verify
					important details before booking or departure.
				</p>
				<p className="mt-4 text-sm text-text-secondary">
					For source methodology, see{" "}
					<Link href="/data-sources" className="text-primary-600 hover:underline">
						Data Sources
					</Link>
					. For corrections, use{" "}
					<Link href="/contact" className="text-primary-600 hover:underline">
						Contact
					</Link>
					.
				</p>
			</SectionCard>
		</DetailPageLayout>
	);
}
