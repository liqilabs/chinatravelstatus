import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { countries, countryList, normalizeCountryCode } from "@/data/countries";
import { generateVisaDetail } from "@/data/rules";
import { DetailPageLayout } from "@/components/DetailPageLayout";
import { EntrySection } from "@/components/visa/EntrySection";
import { BestMethodSection } from "@/components/visa/BestMethodSection";
import { AllOptionsTable } from "@/components/visa/AllOptionsTable";
import { RequirementsSection } from "@/components/visa/RequirementsSection";
import { EntryPortsSection } from "@/components/visa/EntryPortsSection";
import { ApplicationGuideSection } from "@/components/visa/ApplicationGuideSection";
import { FaqSection } from "@/components/visa/FaqSection";
import { SourceAttribution } from "@/components/visa/SourceAttribution";
import { faqPageJsonLd } from "@/lib/jsonld";
import Link from "next/link";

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
	};
}

export default async function VisaCountryPage({ params }: PageProps) {
	const { country: code } = await params;
	const countryData = countries[normalizeCountryCode(code)];
	if (!countryData) notFound();

	const detail = generateVisaDetail(countryData);

	return (
		<DetailPageLayout>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: faqPageJsonLd(detail.faq) }}
			/>
			<EntrySection
				dashboard={detail.dashboard}
				countryName={detail.countryName}
				countryEmoji={detail.countryEmoji}
				lastVerified={detail.lastVerified}
				sources={detail.sources}
			/>

			<BestMethodSection bestMethod={detail.bestMethod} />

			<AllOptionsTable options={detail.allOptions} />

			<RequirementsSection requirements={detail.requirements} />

			<EntryPortsSection entryPorts={detail.entryPorts} />

			<ApplicationGuideSection guide={detail.applicationGuide} />

			<FaqSection faq={detail.faq} />

			<SourceAttribution
				sources={detail.sources}
				lastVerified={detail.lastVerified}
			/>

			<nav className="type-body flex flex-wrap gap-4">
				<Link href="/payment" className="text-primary-600 hover:underline">
					Payment Guide →
				</Link>
				<Link href="/internet" className="text-primary-600 hover:underline">
					Internet Guide →
				</Link>
				<Link href="/flights" className="text-primary-600 hover:underline">
					Flights →
				</Link>
				<Link href="/hotels" className="text-primary-600 hover:underline">
					Hotels →
				</Link>
			</nav>
		</DetailPageLayout>
	);
}
