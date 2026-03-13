import type { Metadata } from "next";
import { internetContent } from "@/data/internet-content";
import { DetailPageLayout } from "@/components/DetailPageLayout";
import { SectionCard } from "@/components/content/SectionCard";
import { IntroCallout } from "@/components/content/IntroCallout";
import { StatusGrid } from "@/components/content/StatusGrid";
import { ComparisonTable } from "@/components/content/ComparisonTable";
import { StepList } from "@/components/content/StepList";
import { TrustMetadata } from "@/components/content/TrustMetadata";
import { FaqSection } from "@/components/visa/FaqSection";
import { faqPageJsonLd } from "@/lib/jsonld";
import { BrandLogo } from "@/components/BrandLogo";

export const metadata: Metadata = {
	title: "Internet in China — eSIM & App Guide | China Travel Status",
	description:
		"What's blocked in China, which eSIM to use, essential apps to download, and how to stay connected as a tourist.",
	alternates: {
		canonical: "/internet",
	},
};

export default function InternetPage() {
	return (
		<DetailPageLayout>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: faqPageJsonLd(internetContent.faq) }}
			/>
			<h1 className="type-h1 text-text-primary">
				Internet in China: What Works & What Doesn&apos;t
			</h1>

			<IntroCallout title="Quick answer" items={internetContent.quickAnswer} />

			<SectionCard title="Blocked & Available Services on Local Networks">
				<p className="mb-3 type-caption text-text-secondary">
					Status on local mainland Chinese networks. With a roaming eSIM, most blocked services usually remain accessible.
				</p>
				<StatusGrid items={internetContent.blockedServices} />
				<TrustMetadata
					metadata={internetContent.trust.blockedServices.metadata}
					claimLabel={internetContent.trust.blockedServices.label}
				/>
			</SectionCard>

			<SectionCard title="Why eSIM Roaming Works">
				<ul className="space-y-2">
					{internetContent.whyEsim.map((point) => (
						<li key={point} className="type-body flex gap-2 text-text-primary">
							<span className="text-primary-600 shrink-0">✓</span>
							{point}
						</li>
					))}
				</ul>
				<TrustMetadata
					metadata={internetContent.trust.esimRoaming.metadata}
					claimLabel={internetContent.trust.esimRoaming.label}
				/>
			</SectionCard>

			<SectionCard title="eSIM Options for China">
				<div className="rounded-xl border border-primary-200 bg-primary-50 p-4">
					<p className="type-kicker text-primary-700">
						{internetContent.topRecommendation.title}
					</p>
					<p className="mt-1 type-body text-text-primary">
						{internetContent.topRecommendation.description}
					</p>
				</div>
				<TrustMetadata
					metadata={internetContent.trust.topRecommendation.metadata}
					claimLabel={internetContent.trust.topRecommendation.label}
					title={null}
				/>
				<ComparisonTable
					headers={["Provider", "Data", "Duration", "Price"]}
					rows={internetContent.esimComparison.map((e) => e.cells)}
					logoDomains={internetContent.esimComparison.map((e) => e.domain)}
					providerUrls={internetContent.esimComparison.map((e) => e.url)}
				/>
				<p className="mt-3 type-caption text-text-secondary">
					Prices checked {internetContent.esimLastVerified}. Visit provider sites for current plans.
				</p>
				<TrustMetadata
					metadata={internetContent.trust.esimComparison.metadata}
					claimLabel={internetContent.trust.esimComparison.label}
					title={null}
				/>
			</SectionCard>

			<SectionCard title="eSIM Setup Guide">
				<StepList steps={internetContent.esimSetupSteps} />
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
								<span className="type-body font-medium text-text-primary">
									{app.name}
								</span>
								<span className="type-badge rounded bg-primary-50 px-1.5 py-0.5 text-primary-600">
									{app.category}
								</span>
							</div>
							<p className="mt-1 type-body text-text-secondary">
								{app.description}
							</p>
						</div>
					))}
				</div>
				<TrustMetadata
					metadata={internetContent.trust.recommendedApps.metadata}
					claimLabel={internetContent.trust.recommendedApps.label}
				/>
			</SectionCard>

			<SectionCard title="Offline Preparation">
				<ul className="space-y-2">
					{internetContent.offlinePrep.map((tip) => (
						<li key={tip} className="type-body flex gap-2 text-text-primary">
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
