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

const difficultyBadgeBg = {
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
			className={`rounded-xl border border-border border-l-4 ${difficultyBorderColor[difficulty]} bg-bg-card p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] sm:p-6`}
		>
			{/* Row 1: Verdict + Badge */}
			<div className="flex flex-wrap items-center gap-x-2 gap-y-1">
				<span className="type-verdict text-text-primary">
					{verdict}
				</span>
				{badge ? (
					<span
						className={`inline-block rounded px-2 py-0.5 type-badge text-white ${difficultyBadgeBg[difficulty]}`}
					>
						{badge}
					</span>
				) : null}
			</div>

			{/* Row 2: Method */}
			<div className="mt-3">
				<p className="type-caption text-text-secondary">
					Best entry method
				</p>
				<p className="mt-1 type-body text-text-primary">
					{methodDescription}
				</p>
			</div>

			{/* Row 3: Supporting detail */}
			<p className="mt-2.5 type-caption text-text-secondary">
				{supportingDetail}
			</p>

			{/* Row 4: CTA */}
			{ctaHref ? (
				<Link
					href={ctaHref}
					className="mt-3.5 inline-block type-body text-primary-600 hover:underline"
				>
					{ctaText}
				</Link>
			) : (
				<span className="mt-3.5 inline-block type-body cursor-default text-primary-600 opacity-50">
					{ctaText}
				</span>
			)}
		</div>
	);
}
