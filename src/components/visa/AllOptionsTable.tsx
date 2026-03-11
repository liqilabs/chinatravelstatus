import type { VisaOptionRow } from "@/data/types";

export function AllOptionsTable({ options }: { options: VisaOptionRow[] }) {
	return (
		<section>
			<h2 className="type-h2 text-text-primary">
				All Entry Options
			</h2>

			<div className="mt-4 overflow-x-auto">
				<table className="type-body w-full min-w-max border-collapse">
					<thead>
						<tr className="border-b border-border text-left">
							<th className="pb-2 pl-3 pr-4 type-caption font-medium text-text-secondary">
								Method
							</th>
							<th className="pb-2 pr-4 type-caption font-medium text-text-secondary">
								Eligible
							</th>
							<th className="pb-2 pr-4 type-caption font-medium text-text-secondary">
								Max Stay
							</th>
							<th className="pb-2 pr-3 type-caption font-medium text-text-secondary">
								Conditions
							</th>
						</tr>
					</thead>
					<tbody>
						{options.map((opt) => (
							<tr
								key={opt.method}
								className={`border-b border-border ${opt.recommendation ? "bg-primary-50 rounded-lg" : ""}`}
							>
								<td className="py-3 pl-3 pr-4 text-text-primary font-medium">
									{opt.method}
									{opt.recommendation && (
										<span className="ml-1.5 type-badge text-primary-600">
											★
										</span>
									)}
								</td>
								<td className="py-3 pr-4">
									{opt.eligible ? (
										<span className="text-status-green">Yes</span>
									) : (
										<span className="text-status-red">No</span>
									)}
								</td>
								<td className="py-3 pr-4 text-text-primary">{opt.maxStay}</td>
								<td className="py-3 pr-3 text-text-secondary">{opt.conditions}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</section>
	);
}
