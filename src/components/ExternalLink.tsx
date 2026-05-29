import type { AnchorHTMLAttributes, ReactNode } from "react";

export type ExternalLinkKind = "reference" | "commercial";

export function getExternalLinkRel(kind: ExternalLinkKind = "reference"): string {
	const tokens = ["noopener", "noreferrer"];

	if (kind === "commercial") {
		tokens.unshift("nofollow");
	}

	return tokens.join(" ");
}

export function ExternalLink({
	href,
	children,
	kind = "reference",
	rel,
	target = "_blank",
	...props
}: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "href"> & {
	children: ReactNode;
	href: string;
	kind?: ExternalLinkKind;
}) {
	return (
		<a
			{...props}
			href={href}
			target={target}
			rel={rel ?? getExternalLinkRel(kind)}
		>
			{children}
		</a>
	);
}
