"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

const BRANDFETCH_CLIENT_ID = process.env.NEXT_PUBLIC_BRANDFETCH_CLIENT_ID?.trim() || "";
const TYPE_FALLBACKS = {
	icon: ["icon", "logo", "symbol"],
	logo: ["logo", "icon", "symbol"],
	symbol: ["symbol", "icon", "logo"],
} as const;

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
	const fallbackTypes = useMemo(() => TYPE_FALLBACKS[type], [type]);
	const [fallbackIndex, setFallbackIndex] = useState(0);

	useEffect(() => {
		setFallbackIndex(0);
	}, [domain, type]);

	const currentType = fallbackTypes[fallbackIndex];

	if (!BRANDFETCH_CLIENT_ID || !currentType) return null;

	return (
		<Image
			src={`https://cdn.brandfetch.io/${domain}/fallback/404/${currentType}?c=${BRANDFETCH_CLIENT_ID}`}
			alt={`${name} ${currentType}`}
			width={size}
			height={size}
			sizes={`${size}px`}
			unoptimized
			className="inline-block shrink-0 rounded object-contain shadow-sm"
			style={{ width: size, height: size }}
			onError={() => setFallbackIndex((index) => index + 1)}
		/>
	);
}
