import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { countries, countryList, normalizeCountryCode } from "@/data/countries";
import { generateVisaDetail } from "@/data/rules";
import { HAINAN_MAX_DAYS, HAINAN_PATH, hasHainanGuideCallout } from "@/data/hainan";
import { DetailPageLayout } from "@/components/DetailPageLayout";
import { EntrySection } from "@/components/visa/EntrySection";
import { BestMethodSection } from "@/components/visa/BestMethodSection";
import { AllOptionsTable } from "@/components/visa/AllOptionsTable";
import { RequirementsSection } from "@/components/visa/RequirementsSection";
import { EntryPortsSection } from "@/components/visa/EntryPortsSection";
import { ApplicationGuideSection } from "@/components/visa/ApplicationGuideSection";
import { FaqSection } from "@/components/visa/FaqSection";
import { SourceAttribution } from "@/components/visa/SourceAttribution";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/jsonld";
import Link from "next/link";
import {
	getCountryGuideHref,
	getRelatedCountryGuides,
} from "@/data/visa-navigation";

interface PageProps {
	params: Promise<{ country: string }>;
}

export async function generateStaticParams() {
	return countryList.map((c) => ({
		country: normalizeCountryCode(c.code),
	}));
}

export async function generateMetadata({
	params,
}: PageProps): Promise<Metadata> {
	const { country: code } = await params;
	const countryData = countries[normalizeCountryCode(code)];
	if (!countryData) return {};

	return {
		title: `${countryData.name} → China Visa & Entry Guide | China Travel Status`,
		description: `Visa requirements and entry guide for ${countryData.name} passport holders visiting China. Updated ${countryData.lastVerified}.`,
		alternates: {
			canonical: `/visa/${normalizeCountryCode(countryData.code)}`,
		},
	};
}

export default async function VisaCountryPage({ params }: PageProps) {
	const { country: code } = await params;
	const countryData = countries[normalizeCountryCode(code)];
	if (!countryData) notFound();

	const detail = generateVisaDetail(countryData);
	const relatedCountryGuides = getRelatedCountryGuides(countryData.code);
	const showHainan = hasHainanGuideCallout(countryData.code);
	const dashboard = showHainan
		? { ...detail.dashboard, verdict: "Nationwide: 240-hour transit visa-free" }
		: detail.dashboard;
	const faq = showHainan
		? [
			{
				question: `Can ${detail.countryName} passport holders visit China without a visa?`,
				answer: `For a regular visit outside Hainan, you generally need a visa. The 240-hour transit scheme is available separately for eligible itineraries. For eligible short visits limited to Hainan, ordinary-passport holders may use the separate Hainan waiver for up to ${HAINAN_MAX_DAYS} days.`,
			},
			...detail.faq.slice(1),
		]
		: detail.faq;
	const options = showHainan
		? [
			...detail.allOptions.map((option) => option.method === "Visa-free entry"
				? { ...option, method: "Nationwide visa-free entry" }
				: option),
			{
				method: "Hainan regional visa-free entry",
				eligible: true,
				maxStay: `${HAINAN_MAX_DAYS} days`,
				conditions: "Ordinary passport, eligible short visit limited to Hainan, and an eligible entry route",
				recommendation: false,
			},
		]
		: detail.allOptions;

	return (
		<DetailPageLayout>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: breadcrumbJsonLd([
						{ name: "Home", path: "/" },
						{ name: "Visa guides", path: "/visa" },
						{
							name: `${detail.countryName} visa guide`,
							path: getCountryGuideHref(countryData.code),
						},
					]),
				}}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: faqPageJsonLd(faq) }}
			/>
			<EntrySection
				dashboard={dashboard}
				countryName={detail.countryName}
				countryEmoji={detail.countryEmoji}
				lastVerified={detail.lastVerified}
				sources={detail.sources}
			/>

			{showHainan && (
				<aside className="rounded-xl border border-border bg-bg-card p-4" aria-label="Regional Hainan option">
					<p className="type-body text-text-primary">
						<strong>Visiting only Hainan?</strong> Eligible ordinary-passport holders can use a separate regional waiver for up to {HAINAN_MAX_DAYS} days.
					</p>
					<Link href={HAINAN_PATH} className="mt-2 inline-block type-body font-medium text-primary-600 hover:underline">
						Check Hainan eligibility and entry routes →
					</Link>
				</aside>
			)}

			<BestMethodSection bestMethod={detail.bestMethod} />

			<AllOptionsTable options={options} />

			<RequirementsSection requirements={detail.requirements} />

			<EntryPortsSection entryPorts={detail.entryPorts} />

			<ApplicationGuideSection guide={detail.applicationGuide} />

			<FaqSection faq={faq} />

			<SourceAttribution
				sources={detail.sources}
				lastVerified={detail.lastVerified}
			/>

			<section className="scroll-mt-24">
				<div className="sm:flex sm:items-center sm:gap-3">
					<h2 className="type-h2 text-text-primary">
						Related Country Guides
					</h2>
					<div className="mt-2 hidden h-px flex-1 bg-border sm:mt-0 sm:block" />
				</div>
				<p className="mt-4 type-body text-text-secondary">
					Other passport guides with similar China entry rules.
				</p>
				<div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
					<Link href="/visa" className="type-body font-medium text-primary-600 hover:underline">
						All country guides →
					</Link>
					{relatedCountryGuides.map((country) => (
						<Link
							key={country.code}
							href={country.href}
							className="type-body text-primary-600 hover:underline"
						>
							{country.emoji} {country.name}
						</Link>
					))}
				</div>
			</section>

			<section className="scroll-mt-24">
				<div className="sm:flex sm:items-center sm:gap-3">
					<h2 className="type-h2 text-text-primary">
						Related Planning Guides
					</h2>
					<div className="mt-2 hidden h-px flex-1 bg-border sm:mt-0 sm:block" />
				</div>
				<nav className="mt-4 type-body flex flex-wrap gap-4">
					<Link href="/payment" className="text-primary-600 hover:underline">
						Payment Guide →
					</Link>
					<Link href="/internet" className="text-primary-600 hover:underline">
						Internet Guide →
					</Link>
					<Link href="/transport" className="text-primary-600 hover:underline">
						Transport Guide →
					</Link>
					<Link href="/flights" className="text-primary-600 hover:underline">
						Flights →
					</Link>
					<Link href="/hotels" className="text-primary-600 hover:underline">
						Hotels →
					</Link>
				</nav>
			</section>
		</DetailPageLayout>
	);
}
