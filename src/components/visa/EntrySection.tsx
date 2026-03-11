import type { VisaDashboard } from "@/data/types";

const difficultyBorderColor = {
	easy: "border-l-status-green",
	medium: "border-l-status-amber",
	hard: "border-l-status-red",
} as const;

const difficultyBadgeBg = {
	easy: "bg-status-green",
	medium: "bg-status-amber",
	hard: "bg-status-red",
} as const;

export function EntrySection({
	dashboard,
	countryName,
	countryEmoji,
	lastVerified,
	sources,
}: {
	dashboard: VisaDashboard;
	countryName: string;
	countryEmoji: string;
	lastVerified: string;
	sources: { authority: string; url?: string }[];
}) {
	return (
		<section>
			<h1 className="type-h1 text-text-primary">
				{countryEmoji} {countryName} → China: Visa & Entry Guide
			</h1>

			<div
				className={`mt-4 rounded-xl border border-border border-l-4 ${difficultyBorderColor[dashboard.difficulty]} bg-bg-card p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] sm:p-6`}
			>
				<div className="flex items-center">
					<span className="type-verdict text-text-primary">
						{dashboard.verdict}
					</span>
					<span
						className={`ml-2 inline-block rounded px-2 py-0.5 type-badge text-white ${difficultyBadgeBg[dashboard.difficulty]}`}
					>
						{dashboard.badge}
					</span>
				</div>

				<div className="mt-3">
					<p className="type-caption text-text-secondary">Best entry method</p>
					<p className="mt-0.5 type-body text-text-primary">
						{dashboard.methodDescription}
					</p>
				</div>

				<p className="mt-3 type-caption text-text-secondary">
					{dashboard.supportingDetail}
				</p>
			</div>

			<div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 type-caption text-text-secondary">
				<span>Last verified: {lastVerified}</span>
				<span>{sources.length} source{sources.length === 1 ? "" : "s"} listed below</span>
			</div>
		</section>
	);
}
