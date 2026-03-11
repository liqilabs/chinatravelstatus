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
			<h2 className="type-h2 text-text-primary">
				Requirements
			</h2>

			<div className="mt-4 space-y-4">
				<div className="rounded-lg border border-border bg-bg-card p-4">
					<h3 className="type-kicker text-text-secondary">
						Passport
					</h3>
					<p className="mt-1 type-body text-text-primary">{requirements.passport}</p>
				</div>

				<div className="rounded-lg border border-border bg-bg-card p-4">
					<h3 className="type-kicker text-text-secondary">
						Documents
					</h3>
					<ul className="mt-2 space-y-1">
						{requirements.documents.map((doc) => (
							<li key={doc} className="type-body flex gap-2 text-text-primary">
								<span className="text-text-secondary shrink-0">•</span>
								{doc}
							</li>
						))}
					</ul>
				</div>

				{requirements.other.length > 0 && (
					<div className="rounded-lg border border-border bg-bg-card p-4">
						<h3 className="type-kicker text-text-secondary">
							Other
						</h3>
						<ul className="mt-2 space-y-1">
							{requirements.other.map((item) => (
								<li
									key={item}
									className="type-body flex gap-2 text-text-primary"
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
