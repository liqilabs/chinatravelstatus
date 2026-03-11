export function SourceAttribution({
	sources,
	lastVerified,
}: {
	sources: { authority: string; url?: string }[];
	lastVerified: string;
}) {
	return (
		<section className="border-t border-border pt-6">
			<h2 className="text-sm font-medium text-text-secondary uppercase tracking-wide">
				Sources & Verification
			</h2>

			<div className="mt-2 space-y-1">
					{sources.map((s) => (
						<p key={`${s.authority}-${s.url ?? ""}`} className="text-sm text-text-secondary">
						{s.url ? (
							<a
								href={s.url}
								target="_blank"
								rel="noopener noreferrer"
								className="text-primary-600 hover:underline"
							>
								{s.authority}
							</a>
						) : (
							s.authority
						)}
					</p>
				))}
			</div>

			<p className="mt-2 text-xs text-text-secondary">
				Last verified: {lastVerified}. Visa policies can change without notice.
				Always verify with official sources before traveling.
			</p>
		</section>
	);
}
