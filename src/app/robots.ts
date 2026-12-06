import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { isProductionHost, SITE_URL } from "@/lib/seo";

export default async function robots(): Promise<MetadataRoute.Robots> {
	const headersList = await headers();
	const isProduction = isProductionHost(headersList.get("host"));

	if (!isProduction) {
		return {
			rules: {
				userAgent: "*",
				disallow: "/",
			},
		};
	}

	return {
		rules: {
			userAgent: "*",
			allow: "/",
			disallow: "/design-system",
		},
		sitemap: `${SITE_URL}/sitemap.xml`,
	};
}
