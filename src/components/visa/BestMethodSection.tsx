import type { EntryMethod } from "@/data/types";

export function BestMethodSection({
	bestMethod,
}: {
	bestMethod: EntryMethod & { details: string[]; restrictions: string[] };
}) {
	return (
		<section>
			<h2 className="type-h2 text-text-primary">
				Recommended: {bestMethod.method}
			</h2>

			<div className="mt-4 space-y-4">
				<div>
					<h3 className="type-kicker text-text-secondary">
						How it works
					</h3>
					<ul className="mt-2 space-y-1.5">
						{bestMethod.details.map((d) => (
							<li key={d} className="type-body flex gap-2 text-text-primary">
								<span className="text-status-green mt-0.5 shrink-0">✓</span>
								{d}
							</li>
						))}
					</ul>
				</div>

				<div>
					<h3 className="type-kicker text-text-secondary">
						Restrictions
					</h3>
					<ul className="mt-2 space-y-1.5">
						{bestMethod.restrictions.map((r) => (
							<li key={r} className="type-body flex gap-2 text-text-primary">
								<span className="text-status-amber mt-0.5 shrink-0">!</span>
								{r}
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}
