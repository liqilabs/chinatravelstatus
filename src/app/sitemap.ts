import type { MetadataRoute } from "next";
import { countryList, normalizeCountryCode } from "@/data/countries";
import { FLIGHTS_CONTENT_UPDATED_AT } from "@/data/flights-content";
import { HOTELS_CONTENT_UPDATED_AT } from "@/data/hotels-content";
import { INTERNET_CONTENT_UPDATED_AT } from "@/data/internet-content";
import { PAYMENT_CONTENT_UPDATED_AT } from "@/data/payment-content";
import { SITE_CONTENT_UPDATED_AT } from "@/lib/seo";
import { TRANSPORT_CONTENT_UPDATED_AT } from "@/data/transport-content";
import { countries } from "@/data/countries";
import { getLatestUpdateDate } from "@/data/updates-content";

export default function sitemap(): MetadataRoute.Sitemap {
	const baseUrl = "https://chinatravelstatus.com";
	const latestUpdateDate = getLatestUpdateDate();
	const latestCountryVerified = countryList.reduce((latest, country) => {
		const lastVerified = countries[normalizeCountryCode(country.code)].lastVerified;
		return lastVerified > latest ? lastVerified : latest;
	}, SITE_CONTENT_UPDATED_AT);

	const staticPages: MetadataRoute.Sitemap = [
		{
			url: baseUrl,
			lastModified: SITE_CONTENT_UPDATED_AT,
			changeFrequency: "weekly",
			priority: 1,
		},
		{
			url: `${baseUrl}/visa`,
			lastModified: latestCountryVerified,
			changeFrequency: "weekly",
			priority: 0.95,
		},
		{
			url: `${baseUrl}/payment`,
			lastModified: PAYMENT_CONTENT_UPDATED_AT,
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${baseUrl}/internet`,
			lastModified: INTERNET_CONTENT_UPDATED_AT,
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${baseUrl}/flights`,
			lastModified: FLIGHTS_CONTENT_UPDATED_AT,
			changeFrequency: "monthly",
			priority: 0.7,
		},
		{
			url: `${baseUrl}/hotels`,
			lastModified: HOTELS_CONTENT_UPDATED_AT,
			changeFrequency: "monthly",
			priority: 0.7,
		},
		{
			url: `${baseUrl}/transport`,
			lastModified: TRANSPORT_CONTENT_UPDATED_AT,
			changeFrequency: "monthly",
			priority: 0.7,
		},
		{
			url: `${baseUrl}/updates`,
			lastModified: latestUpdateDate,
			changeFrequency: "daily",
			priority: 0.6,
		},
		{
			url: `${baseUrl}/about`,
			lastModified: SITE_CONTENT_UPDATED_AT,
			changeFrequency: "monthly",
			priority: 0.5,
		},
		{
			url: `${baseUrl}/data-sources`,
			lastModified: SITE_CONTENT_UPDATED_AT,
			changeFrequency: "monthly",
			priority: 0.5,
		},
		{
			url: `${baseUrl}/contact`,
			lastModified: SITE_CONTENT_UPDATED_AT,
			changeFrequency: "monthly",
			priority: 0.4,
		},
	];

	const countryPages: MetadataRoute.Sitemap = countryList.map((c) => ({
		url: `${baseUrl}/visa/${normalizeCountryCode(c.code)}`,
		lastModified: countries[normalizeCountryCode(c.code)].lastVerified,
		changeFrequency: "weekly" as const,
		priority: 0.9,
	}));

	return [...staticPages, ...countryPages];
}
