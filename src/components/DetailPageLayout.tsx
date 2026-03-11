import Link from "next/link";

export function DetailPageLayout({
	children,
	backHref = "/",
	backLabel = "← Back to home",
}: {
	children: React.ReactNode;
	backHref?: string;
	backLabel?: string;
}) {
	return (
		<main className="mx-auto max-w-3xl px-4 sm:px-6 py-8 sm:py-12">
			<Link
				href={backHref}
				className="type-body text-primary-600 hover:underline"
			>
				{backLabel}
			</Link>
			<div className="mt-6 space-y-10 sm:space-y-12">{children}</div>
		</main>
	);
}
