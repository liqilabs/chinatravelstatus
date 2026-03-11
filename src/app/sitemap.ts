import type { MetadataRoute } from "next";
import { countryList, normalizeCountryCode } from "@/data/countries";

export default function sitemap(): MetadataRoute.Sitemap {
	const baseUrl = "https://chinatravelstatus.com";

	const staticPages: MetadataRoute.Sitemap = [
		{
			url: baseUrl,
			lastModified: new Date(),
			changeFrequency: "weekly",
			priority: 1,
		},
		{
			url: `${baseUrl}/payment`,
			lastModified: new Date(),
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${baseUrl}/internet`,
			lastModified: new Date(),
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${baseUrl}/flights`,
			lastModified: new Date(),
			changeFrequency: "monthly",
			priority: 0.7,
		},
		{
			url: `${baseUrl}/hotels`,
			lastModified: new Date(),
			changeFrequency: "monthly",
			priority: 0.7,
		},
		{
			url: `${baseUrl}/transport`,
			lastModified: new Date(),
			changeFrequency: "monthly",
			priority: 0.7,
		},
		{
			url: `${baseUrl}/updates`,
			lastModified: new Date(),
			changeFrequency: "daily",
			priority: 0.6,
		},
	];

	const countryPages: MetadataRoute.Sitemap = countryList.map((c) => ({
		url: `${baseUrl}/visa/${normalizeCountryCode(c.code)}`,
		lastModified: new Date(),
		changeFrequency: "weekly" as const,
		priority: 0.9,
	}));

	return [...staticPages, ...countryPages];
}
