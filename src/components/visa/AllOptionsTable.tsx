import type { VisaOptionRow } from "@/data/types";

export function AllOptionsTable({ options }: { options: VisaOptionRow[] }) {
	return (
		<section>
			<h2 className="text-xl font-semibold text-text-primary sm:text-2xl">
				All Entry Options
			</h2>

			<div className="mt-4 overflow-x-auto">
				<table className="w-full min-w-max text-sm border-collapse">
					<thead>
						<tr className="border-b border-border text-left">
							<th className="pb-2 pl-3 pr-4 font-medium text-text-secondary">
								Method
							</th>
							<th className="pb-2 pr-4 font-medium text-text-secondary">
								Eligible
							</th>
							<th className="pb-2 pr-4 font-medium text-text-secondary">
								Max Stay
							</th>
							<th className="pb-2 pr-3 font-medium text-text-secondary">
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
										<span className="ml-1.5 text-xs text-primary-600 font-semibold">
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
