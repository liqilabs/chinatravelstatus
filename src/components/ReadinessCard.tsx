import Link from "next/link";

interface ReadinessCardProps {
	title: string;
	status: "ready" | "caution" | "unavailable";
	conclusion: string;
	ctaText: string;
	ctaHref?: string;
}

const statusDotColor = {
	ready: "bg-status-green",
	caution: "bg-status-amber",
	unavailable: "bg-status-red",
} as const;

export function ReadinessCard({
	title,
	status,
	conclusion,
	ctaText,
	ctaHref,
}: ReadinessCardProps) {
	return (
		<div className="group flex min-h-[150px] flex-col rounded-[22px] border border-border/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(248,250,252,0.95))] p-4 shadow-[0_12px_30px_rgba(15,23,42,0.05)] transition-transform duration-200 hover:-translate-y-0.5 sm:min-h-[164px] sm:p-5">
			{/* Row 1: Status dot + Title */}
			<div className="flex items-center gap-3">
				<span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/80 bg-white shadow-sm">
					<span
						className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${statusDotColor[status]}`}
					/>
				</span>
				<span className="type-h3 text-text-primary">
					{title}
				</span>
			</div>

			{/* Row 2: Conclusion */}
			<p className="mt-4 line-clamp-3 type-body text-text-secondary">
				{conclusion}
			</p>

			{/* Row 3: CTA — mt-auto pushes to bottom when card stretches */}
			{ctaHref ? (
				<Link
					href={ctaHref}
					className="group mt-auto inline-flex items-center gap-1 pt-4 type-body font-medium text-primary-600"
				>
					{ctaText.replace(" →", "")}
					<span className="cts-link-arrow" aria-hidden="true">→</span>
				</Link>
			) : (
				<span className="mt-auto inline-flex items-center gap-1 pt-4 type-body font-medium text-primary-600 opacity-50">
					{ctaText}
				</span>
			)}
		</div>
	);
}
