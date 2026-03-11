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
			<div className="flex items-center">
				<span className="text-lg font-semibold text-text-primary sm:text-xl">
					{verdict}
				</span>
				{badge ? (
					<span
						className={`ml-2 inline-block rounded px-2 py-0.5 text-xs font-semibold text-white ${difficultyBadgeBg[difficulty]}`}
					>
						{badge}
					</span>
				) : null}
			</div>

			{/* Row 2: Method */}
			<div className="mt-3">
				<p className="text-[13px] text-text-secondary sm:text-sm">
					Best entry method
				</p>
				<p className="mt-0.5 text-[15px] text-text-primary sm:text-base">
					{methodDescription}
				</p>
			</div>

			{/* Row 3: Supporting detail */}
			<p className="mt-3 text-[13px] text-text-secondary sm:text-sm">
				{supportingDetail}
			</p>

			{/* Row 4: CTA */}
			{ctaHref ? (
				<Link
					href={ctaHref}
					className="mt-4 inline-block text-[15px] text-primary-600 hover:underline sm:text-base"
				>
					{ctaText}
				</Link>
			) : (
				<span className="mt-4 inline-block text-[15px] text-primary-600 sm:text-base opacity-50 cursor-default">
					{ctaText}
				</span>
			)}
		</div>
	);
}
