"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryShellLinks } from "@/data/shell";

function getPrimaryLinkClass(isActive: boolean) {
	return `inline-flex h-6 items-center whitespace-nowrap border-b-2 pb-0.5 text-[15px] leading-none transition-colors sm:text-base ${
		isActive
			? "border-primary-600 text-primary-700"
			: "border-transparent text-text-secondary hover:border-border hover:text-text-primary"
	}`;
}

export function SiteHeader() {
	const pathname = usePathname();

	return (
		<header className="border-b border-border bg-bg-card">
			<div className="mx-auto max-w-3xl px-4 pb-4 pt-5 sm:px-6 sm:py-4">
				<div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
					<Link
						href="/"
						className="min-w-0 text-center text-base font-semibold leading-none text-text-primary sm:text-left sm:text-lg"
					>
						China Travel Status
					</Link>

					<nav
						aria-label="Primary"
						className="w-full overflow-x-auto [scrollbar-width:none] sm:mx-0 sm:flex-1 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
					>
						<div className="flex justify-center sm:justify-end">
							<div className="inline-flex min-w-max items-center gap-x-4 sm:w-full sm:justify-end sm:gap-x-5">
								{primaryShellLinks.map((link) => (
									<Link
										key={link.href}
										href={link.href}
										aria-current={pathname === link.href ? "page" : undefined}
										className={getPrimaryLinkClass(pathname === link.href)}
									>
										{link.label}
									</Link>
								))}
							</div>
						</div>
					</nav>
				</div>
			</div>
		</header>
	);
}
