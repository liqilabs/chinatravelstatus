import { ExternalLink } from "@/components/ExternalLink";

export function SourceAttribution({
	sources,
	lastVerified,
}: {
	sources: { authority: string; url?: string }[];
	lastVerified: string;
}) {
	return (
		<section className="border-t border-border pt-6">
			<h2 className="type-kicker text-text-secondary">
				Sources & Verification
			</h2>

			<div className="mt-2 space-y-1">
				{sources.map((s) => (
					<p key={`${s.authority}-${s.url ?? ""}`} className="type-caption text-text-secondary">
						{s.url ? (
							<ExternalLink
								href={s.url}
								className="text-primary-600 hover:underline"
							>
								{s.authority}
							</ExternalLink>
						) : (
							s.authority
						)}
					</p>
				))}
			</div>

			<p className="mt-2 type-caption text-text-secondary">
				Last verified: {lastVerified}. Visa policies can change without notice.
				Always verify with official sources before traveling.
			</p>
		</section>
	);
}
