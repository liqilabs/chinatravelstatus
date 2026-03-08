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
			<h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
				{countryEmoji} {countryName} → China: Visa & Entry Guide
			</h1>

			<div
				className={`mt-4 rounded-xl border border-border border-l-4 ${difficultyBorderColor[dashboard.difficulty]} bg-bg-card p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] sm:p-6`}
			>
				<div className="flex items-center">
					<span className="text-lg font-semibold text-text-primary sm:text-xl">
						{dashboard.verdict}
					</span>
					<span
						className={`ml-2 inline-block rounded px-2 py-0.5 text-xs font-semibold text-white ${difficultyBadgeBg[dashboard.difficulty]}`}
					>
						{dashboard.badge}
					</span>
				</div>

				<div className="mt-3">
					<p className="text-sm text-text-secondary">Best entry method</p>
					<p className="mt-0.5 text-base text-text-primary">
						{dashboard.methodDescription}
					</p>
				</div>

				<p className="mt-3 text-sm text-text-secondary">
					{dashboard.supportingDetail}
				</p>
			</div>

			<div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-secondary">
				<span>Last verified: {lastVerified}</span>
				{sources.map((s) => (
					<span key={s.authority}>
						Source:{" "}
						{s.url ? (
							<a
								href={s.url}
								target="_blank"
								rel="noopener noreferrer"
								className="text-primary-600 hover:underline"
							>
								{s.authority}
							</a>
						) : (
							s.authority
						)}
					</span>
				))}
			</div>
		</section>
	);
}
