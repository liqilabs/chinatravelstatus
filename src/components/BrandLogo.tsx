"use client";

import { useState } from "react";

const BRANDFETCH_CLIENT_ID = process.env.NEXT_PUBLIC_BRANDFETCH_CLIENT_ID ?? "";

export function BrandLogo({
	domain,
	name,
	size = 32,
	type = "icon",
}: {
	domain: string;
	name: string;
	size?: number;
	type?: "icon" | "logo" | "symbol";
}) {
	const [hidden, setHidden] = useState(false);

	if (hidden) return null;

	return (
		<img
			src={`https://cdn.brandfetch.io/${domain}/fallback/404/${type}?c=${BRANDFETCH_CLIENT_ID}`}
			alt={`${name} logo`}
			width={size}
			height={size}
			className="inline-block shrink-0 rounded object-contain shadow-sm"
			style={{ width: size, height: size }}
			onError={() => setHidden(true)}
		/>
	);
}
