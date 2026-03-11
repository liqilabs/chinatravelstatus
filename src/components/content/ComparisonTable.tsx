import { BrandLogo } from "@/components/BrandLogo";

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
			<table className="w-full min-w-max text-sm border-collapse">
				<thead>
					<tr className="border-b border-border text-left">
						{headers.map((h, i) => (
							<th
								key={h}
								className={`pb-2 pr-4 font-medium text-text-secondary ${i === 0 ? "pl-3" : ""} ${i === headers.length - 1 ? "pr-3" : ""} ${i === highlightColumn ? "text-primary-600" : ""}`}
							>
								{h}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map((row, rowIndex) => (
						<tr key={row.join("-")} className="border-b border-border">
							{row.map((cell, i) => (
								<td
									key={`${row[0]}-${headers[i]}`}
									className={`py-3 pr-4 ${i === 0 ? "pl-3 font-medium text-text-primary" : ""} ${i === row.length - 1 ? "pr-3" : ""} ${i !== 0 ? "text-text-secondary" : ""}`}
								>
									{i === 0 && logoDomains?.[rowIndex] ? (
										<span className="inline-flex items-center gap-2">
											<BrandLogo domain={logoDomains[rowIndex]!} name={cell} size={20} />
											{providerUrls?.[rowIndex] ? (
												<a href={providerUrls[rowIndex]} target="_blank" rel="noopener noreferrer" className="underline decoration-border hover:decoration-text-primary">
													{cell}
												</a>
											) : (
												cell
											)}
										</span>
									) : (
										cell
									)}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
