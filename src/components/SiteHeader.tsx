"use client";

import Image from "next/image";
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
		<header className="sticky top-0 z-30 border-b border-white/60 bg-[rgba(248,250,252,0.82)] backdrop-blur-xl">
			<div className="mx-auto max-w-5xl px-4 py-4 sm:px-6">
				<div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
					<div className="flex min-w-0 flex-col items-center gap-2 min-[640px]:flex-row min-[640px]:items-center">
						<Link
							href="/"
							className="inline-flex min-w-0 items-center gap-3 text-center text-[20px] font-semibold leading-none text-text-primary sm:text-left"
						>
							<Image
								src="/logo.png"
								alt="China Travel Status logo"
								width={32}
								height={32}
								className="h-8 w-8 rounded-xl"
							/>
							<span className="min-w-0">China Travel Status</span>
						</Link>
						<div
							className="cts-monitor-pill inline-flex items-center gap-2 rounded-full border border-border/80 px-2.5 py-1 text-text-secondary shadow-sm"
							aria-label="Policy changes monitored"
						>
							<span className="cts-monitor-dot" aria-hidden="true" />
							<span className="type-caption whitespace-nowrap">
								Policy changes monitored
							</span>
							<span className="cts-monitor-sweep" aria-hidden="true" />
						</div>
					</div>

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
