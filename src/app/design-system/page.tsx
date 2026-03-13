import type { Metadata } from "next";
import Link from "next/link";
import { DetailPageLayout } from "@/components/DetailPageLayout";
import { BrandLogo } from "@/components/BrandLogo";
import { VisaSummaryCard } from "@/components/VisaSummaryCard";
import { ReadinessCard } from "@/components/ReadinessCard";
import { DesignSystemCountrySelectorPreview } from "@/components/DesignSystemCountrySelectorPreview";
import { IntroCallout } from "@/components/content/IntroCallout";
import { SectionCard } from "@/components/content/SectionCard";
import { StatusGrid } from "@/components/content/StatusGrid";
import { ComparisonTable } from "@/components/content/ComparisonTable";
import { UpdatesFeed } from "@/components/UpdatesFeed";
import { countryList } from "@/data/countries";

export const metadata: Metadata = {
	title: "Design System Reference | China Travel Status",
	description:
		"Internal design system reference for canonical tokens, shared components, and page patterns.",
	robots: {
		index: false,
		follow: false,
	},
};

const sampleUpdates = [
	{
		date: "2026-03-07",
		category: "Transport" as const,
		title: "Holiday transport demand remained elevated across major hubs.",
		description:
			"Good sample for card density, metadata rhythm, and link hierarchy inside the updates feed.",
		sourceName: "Sample source",
		sourceUrl: "https://example.com/source-1",
		relatedHref: "/transport",
		relatedLabel: "Transport guide",
	},
	{
		date: "2026-02-15",
		category: "Visa" as const,
		title: "Visa-free eligibility update added a new passport market.",
		description:
			"Useful for checking how status-adjacent content behaves without turning category labels into status colors.",
		sourceName: "Sample source",
		sourceUrl: "https://example.com/source-2",
		relatedHref: "/",
		relatedLabel: "Home dashboard",
	},
];

const statusGridWithIcons = [
	{ name: "Google Maps", domain: "google.com", status: "blocked" as const },
	{ name: "Alipay", domain: "alipay.com", status: "available" as const },
	{ name: "WeChat Pay", domain: "wechat.com", status: "partial" as const },
];

const statusGridWithoutIcons = [
	{ name: "Foreign cards at metro gates", status: "partial" as const },
	{ name: "Local SIM setup", status: "available" as const },
	{ name: "Round-trip transit use", status: "blocked" as const },
];

const comparisonRows = [
	["Trip.com", "Strong China coverage", "Good for foreign cards", "Primary"],
	["Google Flights", "Fast comparison", "Book elsewhere", "Research"],
	["Skyscanner", "Useful backup", "Varies by market", "Secondary"],
];

const tokenGroups = [
	{
		title: "Primary",
		items: [
			{ token: "primary-700", hex: "#4338CA", usage: "Button hover" },
			{ token: "primary-600", hex: "#4F46E5", usage: "Primary links and actions" },
			{ token: "primary-200", hex: "#C7D2FE", usage: "Hover borders and soft emphasis" },
			{ token: "primary-50", hex: "#EEF2FF", usage: "Selected state and light highlight" },
		],
	},
	{
		title: "Accent",
		items: [
			{ token: "accent-500", hex: "#14B8A6", usage: "Accessible-ready emphasis" },
			{ token: "accent-50", hex: "#F0FDFA", usage: "Soft ready-state background" },
			{ token: "primary-900", hex: "#312E81", usage: "Small-area emphasis only" },
		],
	},
	{
		title: "Status",
		items: [
			{ token: "status-green", hex: "#22C55E", usage: "Ready / easy" },
			{ token: "status-amber", hex: "#F59E0B", usage: "Conditional / caution" },
			{ token: "status-red", hex: "#EF4444", usage: "Hard / unavailable" },
			{ token: "status-gray", hex: "#9CA3AF", usage: "Unknown / not verified" },
		],
	},
	{
		title: "Neutral",
		items: [
			{ token: "bg-page", hex: "#F8FAFC", usage: "Page background" },
			{ token: "bg-card", hex: "#FFFFFF", usage: "Card surface" },
			{ token: "text-primary", hex: "#1E293B", usage: "Main copy" },
			{ token: "text-secondary", hex: "#64748B", usage: "Meta and support text" },
			{ token: "border", hex: "#E2E8F0", usage: "Card borders and dividers" },
		],
	},
];

const brandSamples = [
	{ name: "Alipay", domain: "alipay.com" },
	{ name: "WeChat Pay", domain: "wechat.com" },
	{ name: "Trip.com", domain: "trip.com" },
	{ name: "Skyscanner", domain: "skyscanner.com" },
	{ name: "Google Flights", domain: "google.com" },
	{ name: "DiDi", domain: "didiglobal.com" },
];

const previewCountries = countryList.filter((country) =>
	["US", "AU", "SG", "JP", "CA"].includes(country.code),
);

const spacingTokens = [
	["space-1", "4px"],
	["space-2", "8px"],
	["space-3", "12px"],
	["space-4", "16px"],
	["space-5", "20px"],
	["space-6", "24px"],
	["space-8", "32px"],
];

export default function DesignSystemPage() {
	return (
		<DetailPageLayout backHref="/" backLabel="← Back to home">
			<h1 className="type-h1 text-text-primary">Design System Reference</h1>
			<p className="mt-3 max-w-2xl type-body text-text-secondary">
				Canonical tokens, shared components, and page fragments for new UI work.
				Use this page as the default style reference before creating new routes or sections.
			</p>

			<SectionCard title="Typography">
				<div className="space-y-4">
					<TypeRow label="H1" className="type-h1 text-text-primary">
						Your guide to visiting China, right now.
					</TypeRow>
					<TypeRow label="H2" className="type-h2 text-text-primary">
						Section title for dense information pages
					</TypeRow>
					<TypeRow label="H3" className="type-h3 text-text-primary">
						Card title or compact content heading
					</TypeRow>
					<TypeRow label="Verdict" className="type-verdict text-text-primary">
						Yes, visa-free for 30 days
					</TypeRow>
					<TypeRow label="Body" className="type-body text-text-primary">
						Default explanatory copy, list items, and most detail-page content should
						feel easy to scan without reading like an article.
					</TypeRow>
					<TypeRow label="Caption" className="type-caption text-text-secondary">
						Last verified March 11, 2026. Use for secondary detail, dates, sources,
						helper notes, and brief section-intro lines.
					</TypeRow>
					<TypeRow label="Kicker" className="type-kicker text-text-secondary">
						Recent updates
					</TypeRow>
					<TypeRow label="Badge" className="type-badge inline-block rounded bg-primary-50 px-2 py-1 text-primary-700">
						Transit only
					</TypeRow>
				</div>
			</SectionCard>

			<SectionCard title="Color Tokens">
				<div className="space-y-6">
					{tokenGroups.map((group) => (
						<div key={group.title}>
							<p className="mb-3 type-kicker text-text-secondary">{group.title}</p>
							<div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
								{group.items.map((item) => (
									<ColorSwatch
										key={item.token}
										token={item.token}
										hex={item.hex}
										usage={item.usage}
									/>
								))}
							</div>
						</div>
					))}
				</div>
			</SectionCard>

			<SectionCard title="Spacing & Layout">
				<div className="space-y-6">
					<div>
						<p className="mb-3 type-kicker text-text-secondary">Spacing scale</p>
						<div className="space-y-3">
							{spacingTokens.map(([token, value]) => (
								<div
									key={token}
									className="rounded-xl border border-border bg-bg-card p-4"
								>
									<div className="flex items-center justify-between gap-4">
										<div>
											<p className="type-body font-medium text-text-primary">{token}</p>
											<p className="type-caption text-text-secondary">{value}</p>
										</div>
										<div className="flex-1">
											<div
												className="h-3 rounded-full bg-primary-200"
												style={{ width: value }}
											/>
										</div>
									</div>
								</div>
							))}
						</div>
					</div>

					<div>
						<p className="mb-3 type-kicker text-text-secondary">Layout frame</p>
						<div className="rounded-xl border border-border bg-bg-card p-4">
							<div className="rounded-lg border border-dashed border-primary-200 bg-bg-page p-4 sm:p-6">
								<div className="mx-auto max-w-3xl rounded-lg border border-border bg-bg-card p-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)] sm:p-5">
									<p className="type-body font-medium text-text-primary">
										Max content width: 768px
									</p>
									<p className="mt-1 type-caption text-text-secondary">
										Mobile side padding: 16px. Desktop side padding: 24px. Card padding:
										16px mobile / 20px desktop.
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</SectionCard>

			<SectionCard title="Brand Icons">
				<div>
					<p className="mb-3 type-kicker text-text-secondary">Default dense-UI usage</p>
					<div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
						{brandSamples.map((brand) => (
							<div
								key={brand.name}
								className="flex items-center gap-3 rounded-xl border border-border bg-bg-card p-4"
							>
								<BrandLogo domain={brand.domain} name={brand.name} size={20} />
								<div>
									<p className="type-body font-medium text-text-primary">
										{brand.name}
									</p>
									<p className="type-caption text-text-secondary">
										Default: compact brand icon in dense product UI
									</p>
								</div>
							</div>
						))}
					</div>
					<p className="mt-3 type-caption text-text-secondary">
						Use the compact icon treatment by default in cards, lists, and tables. Only
						switch to fuller logos when recognition clearly improves the result.
					</p>
				</div>
			</SectionCard>

			<SectionCard title="Interactive Elements">
				<div className="space-y-6">
					<div>
						<p className="mb-3 type-kicker text-text-secondary">Buttons and links</p>
						<div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-bg-card p-4">
							<button
								type="button"
								className="rounded-lg bg-primary-600 px-5 py-3 type-body font-medium text-white transition-colors hover:bg-primary-700"
							>
								Primary action
							</button>
							<button
								type="button"
								className="cursor-not-allowed rounded-lg bg-primary-600/40 px-5 py-3 type-body font-medium text-white"
								disabled
							>
								Disabled action
							</button>
							<Link href="/payment" className="type-body text-primary-600 hover:underline">
								Text link example →
							</Link>
						</div>
					</div>

					<div>
						<p className="mb-3 type-kicker text-text-secondary">Country selector</p>
						<div className="rounded-xl border border-border bg-bg-card p-4">
							<p className="mb-3 type-caption text-text-secondary">
								Searchable combobox preview with country flag, name, and change action.
							</p>
							<DesignSystemCountrySelectorPreview
								countries={previewCountries}
								initialCode="US"
							/>
						</div>
					</div>
				</div>
			</SectionCard>

			<SectionCard title="Homepage First-Screen Pattern">
					<div className="rounded-2xl border border-border bg-bg-card p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] sm:p-6">
						<p className="type-h1 text-text-primary">Your guide to visiting China, right now.</p>
						<p className="mt-4 type-caption text-text-secondary">
							Looks like you&apos;re from the United States. Best time to visit:
							Mar-May, Sep-Nov.
						</p>
					<div className="mt-2">
						<DesignSystemCountrySelectorPreview
							countries={previewCountries}
							initialCode="US"
						/>
					</div>
					<div className="mt-4">
						<VisaSummaryCard
							verdict="Yes, visa-free (30 days)"
							badge="Easy"
							difficulty="easy"
							methodDescription="Use 30-day visa-free entry. No visa application needed."
							supportingDetail="Valid until December 31, 2026. Passport should be valid for at least 6 months."
							ctaText="View full guide →"
							ctaHref="/visa/au"
						/>
					</div>
						<div className="mt-4 grid grid-cols-1 gap-3 min-[320px]:grid-cols-2 sm:gap-4">
						<ReadinessCard
							title="Payment"
							status="ready"
							conclusion="Foreign cards work on Alipay after setup."
							ctaText="Learn more →"
							ctaHref="/payment"
						/>
						<ReadinessCard
							title="Internet"
							status="caution"
							conclusion="Roaming eSIM is the safest default before arrival."
							ctaText="Learn more →"
							ctaHref="/internet"
						/>
					</div>
				</div>
			</SectionCard>

			<SectionCard title="Content Patterns">
				<div className="space-y-6">
					<div>
						<p className="mb-3 type-kicker text-text-secondary">Intro Callout</p>
						<IntroCallout
							title="Quick answer"
							items={[
								"Keep the intro concise and informational.",
								"Use one canonical structure before rolling it out to detail pages.",
								"Reserve status color for real caution states, not arbitrary emphasis.",
							]}
						/>
					</div>
					<div>
						<p className="mb-3 type-kicker text-text-secondary">Status Grid With Brand Icons</p>
						<StatusGrid items={statusGridWithIcons} />
					</div>
					<div>
						<p className="mb-3 type-kicker text-text-secondary">Status Grid Without Icons</p>
						<StatusGrid items={statusGridWithoutIcons} />
					</div>
					<div>
						<p className="mb-3 type-kicker text-text-secondary">Comparison Table</p>
						<ComparisonTable
							headers={["Platform", "Coverage", "Payments", "Role"]}
							rows={comparisonRows}
							highlightColumn={3}
						/>
					</div>
				</div>
			</SectionCard>

			<SectionCard title="Feed Pattern">
				<UpdatesFeed items={sampleUpdates} />
			</SectionCard>
		</DetailPageLayout>
	);
}

function TypeRow({
	label,
	className,
	children,
}: {
	label: string;
	className: string;
	children: React.ReactNode;
}) {
	return (
		<div className="rounded-xl border border-border bg-bg-card p-4">
			<p className="mb-2 type-kicker text-text-secondary">{label}</p>
			<div className={className}>{children}</div>
		</div>
	);
}

function ColorSwatch({
	token,
	hex,
	usage,
}: {
	token: string;
	hex: string;
	usage: string;
}) {
	return (
		<div className="rounded-xl border border-border bg-bg-card p-4">
			<div
				className="h-14 rounded-lg border border-border"
				style={{ backgroundColor: hex }}
			/>
			<div className="mt-3">
				<p className="type-body font-medium text-text-primary">{token}</p>
				<p className="type-caption text-text-secondary">{hex}</p>
				<span className="mt-2 inline-block rounded-full border border-border bg-bg-page px-2 py-1 type-badge text-text-secondary">
					{usage}
				</span>
			</div>
		</div>
	);
}
