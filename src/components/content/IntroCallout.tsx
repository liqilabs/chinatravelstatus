interface IntroCalloutProps {
	title: string;
	items: string[];
	note?: string;
	tone?: "info" | "caution";
}

const toneClasses = {
	info: {
		accent: "border-l-primary-600",
		label: "text-primary-700",
		bullet: "bg-primary-600",
	},
	caution: {
		accent: "border-l-status-amber",
		label: "text-status-amber",
		bullet: "bg-status-amber",
	},
} as const;

export function IntroCallout({
	title,
	items,
	note,
	tone = "info",
}: IntroCalloutProps) {
	const styles = toneClasses[tone];

	return (
		<div
			className={`rounded-xl border border-border border-l-4 ${styles.accent} bg-bg-card px-4 py-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] sm:px-5`}
		>
			<p className={`type-kicker ${styles.label}`}>{title}</p>
			<ul className="mt-3 space-y-2">
				{items.map((item, index) => (
					<li key={`${index}-${item}`} className="type-body flex gap-3 text-text-primary">
						<span
							className={`mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full ${styles.bullet}`}
						/>
						<span>{item}</span>
					</li>
				))}
			</ul>
			{note ? <p className="mt-3 type-caption text-text-secondary">{note}</p> : null}
		</div>
	);
}
