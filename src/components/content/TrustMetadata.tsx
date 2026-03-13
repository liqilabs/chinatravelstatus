import {
	type NonVisaTrustMetadata,
	type TrustVerificationItem,
	VERIFICATION_SCOPE_LABELS,
} from "@/data/non-visa-trust";

function buildRootClassName(variant: "compact" | "boxed") {
	return variant === "boxed"
		? "mt-4 rounded-xl border border-border bg-bg-page px-4 py-3"
		: "mt-4 border-t border-border pt-3";
}

function renderMetadataFields(metadata: NonVisaTrustMetadata) {
	return (
		<>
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
		</>
	);
}

export function TrustMetadata({
	metadata,
	title = "Source and verification",
	claimLabel,
	variant = "compact",
}: {
	metadata: NonVisaTrustMetadata;
	title?: string | null;
	claimLabel?: string;
	variant?: "compact" | "boxed";
}) {
	const rootClassName = buildRootClassName(variant);

	const contentClassName =
		variant === "boxed" ? "mt-2 space-y-3" : title || claimLabel ? "mt-2 space-y-2" : "space-y-2";

	return (
		<section data-trust-variant={variant} className={rootClassName}>
			{title ? <h3 className="type-kicker text-text-secondary">{title}</h3> : null}

			<div className={contentClassName}>
				{claimLabel ? (
					<p className="type-caption font-medium text-text-primary">{claimLabel}</p>
				) : null}

				<div>
					<p className="type-caption text-text-secondary">Sources</p>
					<ul className="mt-1 space-y-1">
						{metadata.sources.map((source) => (
							<li
								key={`${source.kind}-${source.label}`}
								className="type-caption text-text-primary"
							>
								{source.kind === "url" ? (
									<a
										href={source.url}
										target="_blank"
										rel="noopener noreferrer"
										className="text-primary-600 hover:underline"
									>
										{source.label}
									</a>
								) : (
									<span>{source.label}</span>
								)}
							</li>
						))}
					</ul>
				</div>

				{renderMetadataFields(metadata)}
			</div>
		</section>
	);
}

export function TrustMetadataGroup({
	items,
	title = "Source and verification",
	variant = "compact",
}: {
	items: readonly TrustVerificationItem[];
	title?: string | null;
	variant?: "compact" | "boxed";
}) {
	if (items.length === 0) {
		return null;
	}

	const firstSources = items[0].metadata.sources;
	const canShareSources = items.every(
		(item) =>
			item.metadata.sources.length === firstSources.length &&
			item.metadata.sources.every((source, index) => {
				const first = firstSources[index];
				if (!first || source.kind !== first.kind || source.label !== first.label) {
					return false;
				}

				if (source.kind === "record" && first.kind === "record") {
					return true;
				}

				if (source.kind === "url" && first.kind === "url") {
					return source.url === first.url;
				}

				return false;
			}),
	);

	if (!canShareSources) {
		return (
			<>
				{items.map((item, index) => (
					<TrustMetadata
						key={item.label}
						metadata={item.metadata}
						claimLabel={item.label}
						title={index === 0 ? title : null}
						variant={variant}
					/>
				))}
			</>
		);
	}

	const rootClassName = buildRootClassName(variant);
	const contentClassName =
		variant === "boxed" ? "mt-2 space-y-3" : title ? "mt-2 space-y-3" : "space-y-3";

	return (
		<section data-trust-variant={variant} className={rootClassName}>
			{title ? <h3 className="type-kicker text-text-secondary">{title}</h3> : null}

			<div className={contentClassName}>
				<div>
					<p className="type-caption text-text-secondary">Sources</p>
					<ul className="mt-1 space-y-1">
						{firstSources.map((source) => (
							<li key={`${source.kind}-${source.label}`} className="type-caption text-text-primary">
								{source.kind === "url" ? (
									<a
										href={source.url}
										target="_blank"
										rel="noopener noreferrer"
										className="text-primary-600 hover:underline"
									>
										{source.label}
									</a>
								) : (
									<span>{source.label}</span>
								)}
							</li>
						))}
					</ul>
				</div>

				<div className="space-y-3">
					{items.map((item) => (
						<div key={item.label} className="space-y-2 border-t border-border pt-3 first:border-t-0 first:pt-0">
							<p className="type-caption font-medium text-text-primary">{item.label}</p>
							{renderMetadataFields(item.metadata)}
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
