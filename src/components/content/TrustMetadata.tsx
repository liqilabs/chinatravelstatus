import {
	type NonVisaTrustMetadata,
	VERIFICATION_SCOPE_LABELS,
} from "@/data/non-visa-trust";

export function TrustMetadata({
	metadata,
	title = "Source and verification",
	claimLabel,
}: {
	metadata: NonVisaTrustMetadata;
	title?: string;
	claimLabel?: string;
}) {
	return (
		<section className="mt-4 rounded-xl border border-border bg-bg-page px-4 py-3">
			<h3 className="type-kicker text-text-secondary">{title}</h3>

			<div className="mt-2 space-y-3">
				{claimLabel ? (
					<p className="type-caption font-medium text-text-primary">{claimLabel}</p>
				) : null}

				<div>
					<p className="type-caption text-text-secondary">Sources</p>
					<ul className="mt-1 space-y-1">
						{metadata.sources.map((source) => (
							<li
								key={`${source.label}-${source.url ?? ""}`}
								className="type-caption text-text-primary"
							>
								{source.url ? (
									<a
										href={source.url}
										target="_blank"
										rel="noopener noreferrer"
										className="text-primary-600 hover:underline"
									>
										{source.label}
									</a>
								) : (
									source.label
								)}
							</li>
						))}
					</ul>
				</div>

				<div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-2">
					{metadata.kind === "maintained" ? (
						<>
							<p className="type-caption text-text-secondary">
								Last verified:{" "}
								<span className="text-text-primary">{metadata.lastVerified}</span>
							</p>
							<p className="type-caption inline-flex items-center gap-2 text-text-secondary">
								<span>Scope:</span>
								<span className="type-badge rounded-full border border-border bg-bg-card px-2 py-1 text-text-primary">
									{VERIFICATION_SCOPE_LABELS[metadata.verificationScope]}
								</span>
							</p>
						</>
					) : (
						<p className="type-caption text-text-secondary">
							Updated at:{" "}
							<span className="text-text-primary">{metadata.updatedAt}</span>
						</p>
					)}
				</div>

				{metadata.covers ? (
					<p className="type-caption text-text-secondary">
						Covers: <span className="text-text-primary">{metadata.covers}</span>
					</p>
				) : null}

				{metadata.note ? (
					<p className="type-caption text-text-secondary">{metadata.note}</p>
				) : null}
			</div>
		</section>
	);
}
