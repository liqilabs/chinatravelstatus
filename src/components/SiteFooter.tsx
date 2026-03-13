import Image from "next/image";
import Link from "next/link";
import { trustShellLinks } from "@/data/shell";

export function SiteFooter() {
	const year = new Date().getFullYear();

	return (
		<footer className="mt-12 border-t border-border bg-bg-card">
			<div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
				<div className="px-1 py-1 sm:px-0 sm:py-0">
					<div className="grid gap-6 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] sm:items-start">
						<div>
							<div className="flex items-center gap-3">
								<Image
									src="/logo.png"
									alt="China Travel Status logo"
									width={36}
									height={36}
									className="h-9 w-9 rounded-xl"
								/>
								<p className="text-base font-semibold leading-none text-text-primary sm:text-lg">
									China Travel Status
								</p>
							</div>
							<p className="mt-2 max-w-xl type-caption text-text-secondary">
								Structured travel guidance for foreign visitors planning entry,
								payment, internet, and transport in China. Browse{" "}
								<Link href="/visa" className="text-primary-600 hover:text-primary-700">
									country visa guides
								</Link>{" "}
								for passport-specific entry rules.
							</p>
						</div>

						<div className="sm:justify-self-end">
							<div className="flex flex-wrap gap-x-4 gap-y-2 sm:flex-col sm:items-end sm:gap-y-1">
								{trustShellLinks.map((link) => (
									<Link
										key={link.href}
										href={link.href}
										className="type-caption text-text-secondary hover:text-primary-600"
									>
										{link.label}
									</Link>
								))}
							</div>
						</div>
					</div>
				</div>

				<div className="mt-6 border-t border-border pt-4 sm:flex sm:items-start sm:justify-between sm:gap-6">
					<p className="max-w-xl type-caption text-text-secondary">
						Regularly updated, but verify official sources before booking.
					</p>
					<p className="mt-3 w-fit whitespace-nowrap type-caption text-text-secondary sm:ml-auto sm:mt-0 sm:text-right">
						© {year} China Travel Status
					</p>
				</div>
			</div>
		</footer>
	);
}
