import { BrandLogo } from "@/components/BrandLogo";
import { ExternalLink } from "@/components/ExternalLink";

export function ComparisonTable({
	headers,
	rows,
	highlightColumn,
	logoDomains,
	providerUrls,
}: {
	headers: string[];
	rows: string[][];
	highlightColumn?: number;
	logoDomains?: (string | undefined)[];
	providerUrls?: (string | undefined)[];
}) {
	return (
		<div className="overflow-x-auto">
			<table className="type-body w-full min-w-max border-collapse">
				<thead>
					<tr className="border-b border-border text-left">
						{headers.map((h, i) => (
							<th
								key={h}
								className={`type-caption pb-2 font-medium text-text-secondary ${i === 0 ? "pl-3" : ""} ${i === headers.length - 1 ? "pr-3" : "pr-4"} ${i === highlightColumn ? "text-primary-600" : ""}`}
							>
								{h}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map((row, rowIndex) => (
						<tr key={row.join("-")} className="border-b border-border">
							{row.map((cell, i) => {
								const logoDomain = i === 0 ? logoDomains?.[rowIndex] : undefined;
								const providerUrl = i === 0 ? providerUrls?.[rowIndex] : undefined;
								const cellLabel = providerUrl ? (
									<ExternalLink
										href={providerUrl}
										kind="commercial"
										className="text-primary-600 hover:underline"
									>
										{cell}
									</ExternalLink>
								) : (
									cell
								);

								return (
									<td
										key={`${row[0]}-${headers[i]}`}
										className={`py-3 ${i === 0 ? "pl-3 font-medium text-text-primary" : "text-text-secondary"} ${i === row.length - 1 ? "pr-3" : "pr-4"}`}
									>
										{logoDomain ? (
											<span className="inline-flex items-center gap-2">
												<BrandLogo domain={logoDomain} name={cell} size={20} />
												{cellLabel}
											</span>
										) : (
											cellLabel
										)}
									</td>
								);
							})}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
