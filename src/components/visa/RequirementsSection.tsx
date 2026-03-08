export function RequirementsSection({
	requirements,
}: {
	requirements: {
		passport: string;
		documents: string[];
		other: string[];
	};
}) {
	return (
		<section>
			<h2 className="text-xl font-semibold text-text-primary sm:text-2xl">
				Requirements
			</h2>

			<div className="mt-4 space-y-4">
				<div className="rounded-lg border border-border bg-bg-card p-4">
					<h3 className="text-sm font-medium text-text-secondary uppercase tracking-wide">
						Passport
					</h3>
					<p className="mt-1 text-sm text-text-primary">{requirements.passport}</p>
				</div>

				<div className="rounded-lg border border-border bg-bg-card p-4">
					<h3 className="text-sm font-medium text-text-secondary uppercase tracking-wide">
						Documents
					</h3>
					<ul className="mt-2 space-y-1">
						{requirements.documents.map((doc) => (
							<li key={doc} className="flex gap-2 text-sm text-text-primary">
								<span className="text-text-secondary shrink-0">•</span>
								{doc}
							</li>
						))}
					</ul>
				</div>

				{requirements.other.length > 0 && (
					<div className="rounded-lg border border-border bg-bg-card p-4">
						<h3 className="text-sm font-medium text-text-secondary uppercase tracking-wide">
							Other
						</h3>
						<ul className="mt-2 space-y-1">
							{requirements.other.map((item) => (
								<li
									key={item}
									className="flex gap-2 text-sm text-text-primary"
								>
									<span className="text-text-secondary shrink-0">•</span>
									{item}
								</li>
							))}
						</ul>
					</div>
				)}
			</div>
		</section>
	);
}
