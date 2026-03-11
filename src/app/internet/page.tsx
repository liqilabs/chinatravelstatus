import type { Metadata } from "next";
import { internetContent } from "@/data/internet-content";
import { DetailPageLayout } from "@/components/DetailPageLayout";
import { SectionCard } from "@/components/content/SectionCard";
import { StatusGrid } from "@/components/content/StatusGrid";
import { ComparisonTable } from "@/components/content/ComparisonTable";
import { FaqSection } from "@/components/visa/FaqSection";
import { faqPageJsonLd } from "@/lib/jsonld";
import { BrandLogo } from "@/components/BrandLogo";

export const metadata: Metadata = {
	title: "Internet in China — VPN, eSIM & App Guide | China Travel Status",
	description:
		"What's blocked in China, which eSIM to use, essential apps to download, and how to prepare for internet restrictions.",
};

export default function InternetPage() {
	return (
		<DetailPageLayout>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: faqPageJsonLd(internetContent.faq) }}
			/>
			<h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
				Internet in China: What Works & What Doesn&apos;t
			</h1>

			<SectionCard title="Blocked & Available Services">
				<StatusGrid items={internetContent.blockedServices} />
			</SectionCard>

			<SectionCard title="eSIM Options for China">
				<ComparisonTable
					headers={["Provider", "Coverage", "Price", "Notes"]}
					rows={internetContent.esimComparison.map((e) => e.cells)}
					logoDomains={internetContent.esimComparison.map((e) => e.domain)}
				/>
			</SectionCard>

			<SectionCard title="Essential Apps">
				<div className="space-y-3">
					{internetContent.recommendedApps.map((app) => (
						<div
							key={app.name}
							className="rounded-lg border border-border bg-bg-card p-3"
						>
							<div className="flex items-center gap-2">
								{app.domain && (
									<BrandLogo domain={app.domain} name={app.name} size={20} type={app.logoType} />
								)}
								<span className="text-sm font-medium text-text-primary">
									{app.name}
								</span>
								<span className="rounded bg-primary-50 px-1.5 py-0.5 text-xs text-primary-600">
									{app.category}
								</span>
							</div>
							<p className="mt-1 text-sm text-text-secondary">
								{app.description}
							</p>
						</div>
					))}
				</div>
			</SectionCard>

			<SectionCard title="Offline Preparation">
				<ul className="space-y-2">
					{internetContent.offlinePrep.map((tip) => (
						<li key={tip} className="flex gap-2 text-sm text-text-primary">
							<span className="text-text-secondary shrink-0">•</span>
							{tip}
						</li>
					))}
				</ul>
			</SectionCard>

			<FaqSection faq={internetContent.faq} />
		</DetailPageLayout>
	);
}
