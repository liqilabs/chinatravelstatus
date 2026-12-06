import Link from "next/link";

interface VisaSummaryProps {
	verdict: string;
	badge?: string | null;
	difficulty: "easy" | "medium" | "hard" | "neutral";
	methodDescription: string;
	supportingDetail: string;
	ctaText: string;
	ctaHref?: string;
}

const difficultyBorderColor = {
	easy: "border-l-status-green",
	medium: "border-l-status-amber",
	hard: "border-l-status-red",
	neutral: "border-l-status-gray",
} as const;

const difficultyBadgeClass = {
	easy: "cts-status-badge cts-status-badge-easy",
	medium: "cts-status-badge cts-status-badge-medium",
	hard: "cts-status-badge cts-status-badge-hard",
	neutral: "cts-status-badge cts-status-badge-neutral",
} as const;

const difficultyDotBg = {
	easy: "bg-status-green",
	medium: "bg-status-amber",
	hard: "bg-status-red",
	neutral: "bg-status-gray",
} as const;

export function VisaSummaryCard({
	verdict,
	badge,
	difficulty,
	methodDescription,
	supportingDetail,
	ctaText,
	ctaHref,
}: VisaSummaryProps) {
	return (
		<div
			className={`group relative overflow-hidden rounded-[24px] border border-border border-l-4 ${difficultyBorderColor[difficulty]} bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(248,250,252,0.94))] p-5 shadow-[0_18px_40px_rgba(15,23,42,0.08)] transition-transform duration-200 sm:p-6`}
		>
			<div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/80" />

			{/* Row 1: Verdict + Badge */}
			<div className="flex flex-wrap items-center gap-x-2 gap-y-1">
				<span className="type-verdict text-text-primary">
					{verdict}
				</span>
				{badge ? (
					<span
						className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 type-badge ${difficultyBadgeClass[difficulty]}`}
					>
						<span
							className={`h-1.5 w-1.5 shrink-0 rounded-full ${difficultyDotBg[difficulty]}`}
							aria-hidden="true"
						/>
						{badge}
					</span>
				) : null}
			</div>

			{/* Row 2: Method */}
			<div className="mt-4 rounded-2xl border border-border/70 bg-white/70 p-4">
				<p className="type-caption text-text-secondary">
					Best entry method
				</p>
				<p className="mt-1.5 type-body font-medium text-text-primary">
					{methodDescription}
				</p>

				<p className="mt-3 type-caption text-text-secondary">
					{supportingDetail}
				</p>
			</div>

			{/* Row 4: CTA */}
			{ctaHref ? (
				<Link
					href={ctaHref}
					className="group mt-4 inline-flex items-center gap-1 rounded-full bg-primary-600 px-4 py-2.5 type-body font-medium text-white transition-colors hover:bg-primary-700"
				>
					{ctaText.replace(" →", "")}
					<span className="cts-link-arrow" aria-hidden="true">→</span>
				</Link>
			) : (
				<span className="mt-4 inline-flex items-center gap-1 rounded-full bg-primary-600 px-4 py-2.5 type-body font-medium text-white opacity-50">
					{ctaText}
				</span>
			)}
		</div>
	);
}
