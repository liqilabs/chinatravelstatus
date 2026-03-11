import Link from "next/link";
import type { TravelUpdate, TravelUpdateCategory } from "@/data/updates-content";

const categoryStyles: Record<TravelUpdateCategory, string> = {
	Visa: "bg-primary-50 text-primary-700",
	Payment: "bg-accent-50 text-teal-700",
	Internet: "bg-slate-100 text-slate-700",
	Transport: "bg-amber-50 text-amber-900",
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
	month: "short",
	day: "numeric",
	year: "numeric",
});

function formatDate(date: string): string {
	return dateFormatter.format(new Date(`${date}T00:00:00`));
}

export function UpdatesFeed({
	items,
	showRelatedLink = true,
	emptyMessage = "No major travel updates were added in this period.",
}: {
	items: TravelUpdate[];
	showRelatedLink?: boolean;
	emptyMessage?: string;
}) {
	if (items.length === 0) {
		return (
			<div className="rounded-xl border border-border bg-bg-card p-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
				<p className="text-sm text-text-secondary">{emptyMessage}</p>
			</div>
		);
	}

	return (
		<div className="space-y-3">
			{items.map((item) => (
				<article
					key={`${item.date}-${item.title}`}
					className="rounded-xl border border-border bg-bg-card p-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)]"
				>
					<div className="flex flex-wrap items-center gap-2">
						<time className="text-xs text-text-secondary">{formatDate(item.date)}</time>
						<span
							className={`rounded px-2 py-0.5 text-[11px] font-semibold ${categoryStyles[item.category]}`}
						>
							{item.category}
						</span>
					</div>
					<h3 className="mt-2 text-base font-semibold text-text-primary">
						{item.title}
					</h3>
					<p className="mt-2 text-sm text-text-secondary">{item.description}</p>
					<div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
						<a
							href={item.sourceUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="text-primary-600 hover:underline"
						>
							Source: {item.sourceName} →
						</a>
						{showRelatedLink ? (
							<Link
								href={item.relatedHref}
								className="text-primary-600 hover:underline"
							>
								{item.relatedLabel} →
							</Link>
						) : null}
					</div>
				</article>
			))}
		</div>
	);
}
