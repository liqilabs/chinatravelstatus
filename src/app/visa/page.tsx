import type { Metadata } from "next";
import Link from "next/link";
import { DetailPageLayout } from "@/components/DetailPageLayout";
import { IntroCallout } from "@/components/content/IntroCallout";
import { SectionCard } from "@/components/content/SectionCard";
import {
	coreGuideLinks,
	getTopCountryGuides,
	getVisaPolicyClusters,
} from "@/data/visa-navigation";
import { HAINAN_PATH } from "@/data/hainan";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
	title: "China Visa & Entry Guides by Passport | China Travel Status",
	description:
		"Browse China visa and entry guides by passport country. See which travelers are visa-free, transit-only, or need a regular visa before visiting China.",
	alternates: {
		canonical: "/visa",
	},
};

export default function VisaHubPage() {
	const topCountryGuides = getTopCountryGuides();
	const policyClusters = getVisaPolicyClusters();
	const allCountryItems = policyClusters.flatMap((cluster) =>
		cluster.countries.map((country) => ({
			name: country.name,
			path: country.href,
		})),
	);

	return (
		<DetailPageLayout backHref="/" backLabel="← Back to home">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: breadcrumbJsonLd([
						{ name: "Home", path: "/" },
						{ name: "Visa guides", path: "/visa" },
					]),
				}}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: itemListJsonLd(allCountryItems) }}
			/>
			<h1 className="type-h1 text-text-primary">
				China Visa & Entry Guides by Passport
			</h1>

			<IntroCallout
				title="What this page does"
				items={[
					"Shows the supported passport-country guides for entering China.",
					"Separates unilateral visa-free, bilateral visa-free, transit-only, and regular-visa cases.",
					"Helps you jump directly to the most relevant country guide before booking flights or hotels.",
				]}
			/>

			<SectionCard title="Regional Visa-Free Entry">
				<p className="type-body text-text-secondary">
					Visiting Hainan only? Check the separate regional waiver before using the nationwide passport guides below.
				</p>
				<Link href={HAINAN_PATH} className="mt-2 inline-block type-body font-medium text-primary-600 hover:underline">
					Hainan 30-day visa-free guide →
				</Link>
			</SectionCard>

			<SectionCard title="Top Country Guides">
				<p className="type-body text-text-secondary">
					High-priority country guides for travelers who most often need a quick China entry answer.
				</p>
				<div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
					{topCountryGuides.map((country) => (
						<Link
							key={country.code}
							href={country.href}
							className="rounded-xl border border-border bg-bg-card px-4 py-3 text-text-primary shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition-colors hover:border-primary-200"
						>
							<span className="type-body font-medium">
								{country.emoji} {country.name}
							</span>
							<span className="mt-1 block type-caption text-text-secondary">
								View passport-specific entry guide
							</span>
						</Link>
					))}
				</div>
			</SectionCard>

			{policyClusters.map((cluster) => (
				<SectionCard key={cluster.id} title={cluster.title}>
					<p className="type-body text-text-secondary">{cluster.description}</p>
					<div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
						{cluster.countries.map((country) => (
							<Link
								key={country.code}
								href={country.href}
								className="type-body text-primary-600 hover:underline"
							>
								{country.emoji} {country.name}
							</Link>
						))}
					</div>
				</SectionCard>
			))}

			<SectionCard title="Related Planning Guides">
				<div className="space-y-3">
					{coreGuideLinks.map((guide) => (
						<div
							key={guide.href}
							className="rounded-xl border border-border bg-bg-card p-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)]"
						>
							<Link
								href={guide.href}
								className="type-body font-medium text-primary-600 hover:underline"
							>
								{guide.label} →
							</Link>
							<p className="mt-1 type-caption text-text-secondary">
								{guide.description}
							</p>
						</div>
					))}
				</div>
			</SectionCard>
		</DetailPageLayout>
	);
}
