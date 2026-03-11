import Link from "next/link";
import { trustShellLinks } from "@/data/shell";

export function SiteFooter() {
	const year = new Date().getFullYear();

	return (
		<footer className="mt-12 border-t border-border bg-bg-card">
			<div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
				<div className="px-1 py-1 sm:px-0 sm:py-0">
					<div className="grid gap-6 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] sm:items-start">
						<div>
							<p className="text-sm font-medium text-text-primary">
								China Travel Status
							</p>
							<p className="mt-2 max-w-xl text-sm leading-6 text-text-secondary">
								Structured, regularly maintained travel status for foreign visitors
								to China.
							</p>
						</div>

						<div className="sm:justify-self-end">
							<p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-text-secondary">
								Trust & Support
							</p>
							<div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm sm:flex-col sm:items-end sm:gap-y-1">
								{trustShellLinks.map((link) => (
									<Link
										key={link.href}
										href={link.href}
										className="text-text-secondary hover:text-primary-600"
									>
										{link.label}
									</Link>
								))}
							</div>
						</div>
					</div>
				</div>

				<div className="mt-6 border-t border-border pt-4 sm:flex sm:items-start sm:justify-between sm:gap-6">
					<p className="max-w-xl text-xs leading-5 text-text-secondary">
						Disclaimer: Travel rules and payment support can change. Check
						official sources before booking.
					</p>
					<p className="mt-3 w-fit whitespace-nowrap text-[11px] text-text-secondary sm:mt-0 sm:ml-auto sm:text-right sm:text-xs">
						© {year} China Travel Status
					</p>
				</div>
			</div>
		</footer>
	);
}
