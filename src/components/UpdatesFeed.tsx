import Link from "next/link";
import { ExternalLink } from "@/components/ExternalLink";
import type { TravelUpdate, TravelUpdateCategory } from "@/data/updates-content";

const categoryStyles: Record<TravelUpdateCategory, string> = {
	Visa: "border border-border bg-bg-page text-text-secondary",
	Payment: "border border-border bg-bg-page text-text-secondary",
	Internet: "border border-border bg-bg-page text-text-secondary",
	Transport: "border border-border bg-bg-page text-text-secondary",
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
				<p className="type-body text-text-secondary">{emptyMessage}</p>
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
						<time className="type-caption text-text-secondary">{formatDate(item.date)}</time>
						<span
							className={`type-badge rounded px-2 py-0.5 ${categoryStyles[item.category]}`}
						>
							{item.category}
						</span>
					</div>
					<h3 className="mt-2 type-h3 text-text-primary">
						{item.title}
					</h3>
					<p className="mt-2 type-body text-text-secondary">{item.description}</p>
					<div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
						<ExternalLink
							href={item.sourceUrl}
							className="type-body text-primary-600 hover:underline"
						>
							Source: {item.sourceName} →
						</ExternalLink>
						{showRelatedLink ? (
							<Link
								href={item.relatedHref}
								className="type-body text-primary-600 hover:underline"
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
