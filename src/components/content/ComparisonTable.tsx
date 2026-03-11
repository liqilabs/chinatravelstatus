export function ComparisonTable({
	headers,
	rows,
	highlightColumn,
}: {
	headers: string[];
	rows: string[][];
	highlightColumn?: number;
}) {
	return (
		<div className="overflow-x-auto">
			<table className="w-full min-w-max text-sm border-collapse">
				<thead>
					<tr className="border-b border-border text-left">
						{headers.map((h, i) => (
							<th
								key={h}
								className={`pb-2 pr-4 font-medium text-text-secondary ${i === highlightColumn ? "text-primary-600" : ""}`}
							>
								{h}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map((row) => (
						<tr key={row.join("-")} className="border-b border-border">
							{row.map((cell, i) => (
								<td
									key={`${row[0]}-${headers[i]}`}
									className={`py-3 pr-4 ${i === 0 ? "font-medium text-text-primary" : "text-text-secondary"}`}
								>
									{cell}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
