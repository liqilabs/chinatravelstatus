export function ApplicationGuideSection({
	guide,
}: {
	guide: {
		needed: boolean;
		steps: string[];
		processingDays: [number, number] | null;
		fees: string | null;
		embassyNote: string | null;
	};
}) {
	if (!guide.needed) return null;

	return (
		<section>
			<h2 className="text-xl font-semibold text-text-primary sm:text-2xl">
				How to Apply
			</h2>

			<ol className="mt-4 space-y-3">
				{guide.steps.map((step, i) => (
					<li key={step} className="flex gap-3 text-sm text-text-primary">
						<span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-50 text-xs font-semibold text-primary-600">
							{i + 1}
						</span>
						{step}
					</li>
				))}
			</ol>

			<div className="mt-4 flex flex-wrap gap-4 text-sm text-text-secondary">
				{guide.processingDays && (
					<span>
						Processing: {guide.processingDays[0]}–{guide.processingDays[1]}{" "}
						business days
					</span>
				)}
				{guide.fees && <span>Fees: {guide.fees}</span>}
			</div>

			{guide.embassyNote && (
				<p className="mt-3 text-sm text-text-secondary italic">
					{guide.embassyNote}
				</p>
			)}
		</section>
	);
}
