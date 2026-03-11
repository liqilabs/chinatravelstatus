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
		<div className="flex min-h-[116px] flex-col rounded-xl border border-border bg-bg-card p-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)] sm:min-h-[124px] sm:p-5">
			{/* Row 1: Status dot + Title */}
			<div className="flex items-center gap-2.5">
				<span
					className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${statusDotColor[status]}`}
				/>
				<span className="type-body font-semibold text-text-primary">
					{title}
				</span>
			</div>

			{/* Row 2: Conclusion */}
			<p className="mt-2 line-clamp-2 type-caption text-text-secondary">
				{conclusion}
			</p>

			{/* Row 3: CTA — mt-auto pushes to bottom when card stretches */}
			{ctaHref ? (
				<Link
					href={ctaHref}
					className="mt-auto inline-block pt-3 type-caption font-medium text-primary-600 hover:underline"
				>
					{ctaText}
				</Link>
			) : (
				<span className="mt-auto inline-block cursor-default pt-3 type-caption font-medium text-primary-600 opacity-50">
					{ctaText}
				</span>
			)}
		</div>
	);
}
