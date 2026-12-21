import type { MetadataRoute } from "next";
import { countryList, countries, normalizeCountryCode } from "@/data/countries";
import { FLIGHTS_CONTENT_UPDATED_AT } from "@/data/flights-content";
import { HOTELS_CONTENT_UPDATED_AT } from "@/data/hotels-content";
import { INTERNET_CONTENT_UPDATED_AT } from "@/data/internet-content";
import { PAYMENT_CONTENT_UPDATED_AT } from "@/data/payment-content";
import { TRANSPORT_CONTENT_UPDATED_AT } from "@/data/transport-content";
import { HAINAN_ANNOUNCED, HAINAN_PATH } from "@/data/hainan";
import { getLatestUpdateDate } from "@/data/updates-content";
import { getCountryGuideHref } from "@/data/visa-navigation";
import { getAbsoluteSiteUrl, SITE_CONTENT_UPDATED_AT } from "@/lib/seo";

export type SitemapEntry = MetadataRoute.Sitemap[number];

export interface CountrySitemapRecord {
	code: string;
	lastVerified?: string | null;
}

interface StaticSitemapInput {
	siteContentUpdatedAt: string;
	latestCountryVerified?: string;
	latestUpdateDate?: string;
	paymentUpdatedAt: string;
	internetUpdatedAt: string;
	flightsUpdatedAt: string;
	hotelsUpdatedAt: string;
	transportUpdatedAt: string;
}

function createSitemapEntry({
	path,
	lastModified,
	changeFrequency,
	priority,
}: {
	path: string;
	lastModified?: string;
	changeFrequency: SitemapEntry["changeFrequency"];
	priority: number;
}): SitemapEntry {
	const entry: SitemapEntry = {
		url: getAbsoluteSiteUrl(path),
		changeFrequency,
		priority,
	};

	if (lastModified) {
		entry.lastModified = lastModified;
	}

	return entry;
}

export function getLatestAvailableDate(
	dates: Array<string | null | undefined>,
): string | undefined {
	const availableDates = dates.filter((date): date is string => Boolean(date));
	if (availableDates.length === 0) {
		return undefined;
	}

	return [...availableDates].sort((a, b) => a.localeCompare(b)).at(-1);
}

export function buildStaticSitemapEntries({
	siteContentUpdatedAt,
	latestCountryVerified,
	latestUpdateDate,
	paymentUpdatedAt,
	internetUpdatedAt,
	flightsUpdatedAt,
	hotelsUpdatedAt,
	transportUpdatedAt,
}: StaticSitemapInput): MetadataRoute.Sitemap {
	return [
		createSitemapEntry({
			path: "/",
			lastModified: siteContentUpdatedAt,
			changeFrequency: "weekly",
			priority: 1,
		}),
		createSitemapEntry({
			path: "/visa",
			lastModified: latestCountryVerified,
			changeFrequency: "weekly",
			priority: 0.95,
		}),
		createSitemapEntry({
			path: HAINAN_PATH,
			lastModified: HAINAN_ANNOUNCED,
			changeFrequency: "monthly",
			priority: 0.8,
		}),
		createSitemapEntry({
			path: "/payment",
			lastModified: paymentUpdatedAt,
			changeFrequency: "monthly",
			priority: 0.8,
		}),
		createSitemapEntry({
			path: "/internet",
			lastModified: internetUpdatedAt,
			changeFrequency: "monthly",
			priority: 0.8,
		}),
		createSitemapEntry({
			path: "/flights",
			lastModified: flightsUpdatedAt,
			changeFrequency: "monthly",
			priority: 0.7,
		}),
		createSitemapEntry({
			path: "/hotels",
			lastModified: hotelsUpdatedAt,
			changeFrequency: "monthly",
			priority: 0.7,
		}),
		createSitemapEntry({
			path: "/transport",
			lastModified: transportUpdatedAt,
			changeFrequency: "monthly",
			priority: 0.7,
		}),
		createSitemapEntry({
			path: "/updates",
			lastModified: latestUpdateDate,
			changeFrequency: "daily",
			priority: 0.6,
		}),
		createSitemapEntry({
			path: "/about",
			changeFrequency: "monthly",
			priority: 0.5,
		}),
		createSitemapEntry({
			path: "/data-sources",
			changeFrequency: "monthly",
			priority: 0.5,
		}),
		createSitemapEntry({
			path: "/contact",
			changeFrequency: "monthly",
			priority: 0.4,
		}),
	];
}

export function buildCountrySitemapEntries(
	countryRecords: CountrySitemapRecord[],
): MetadataRoute.Sitemap {
	return countryRecords
		.filter(
			(country): country is CountrySitemapRecord & { lastVerified: string } =>
				Boolean(country.lastVerified),
		)
		.map((country) =>
			createSitemapEntry({
				path: getCountryGuideHref(country.code),
				lastModified: country.lastVerified,
				changeFrequency: "weekly",
				priority: 0.9,
			}),
		);
}

export function buildSitemapEntries(): MetadataRoute.Sitemap {
	const countryRecords = countryList.map((country) => ({
		code: country.code,
		lastVerified: countries[normalizeCountryCode(country.code)].lastVerified,
	}));

	const latestCountryVerified = getLatestAvailableDate(
		countryRecords.map((country) => country.lastVerified),
	);

	return [
		...buildStaticSitemapEntries({
			siteContentUpdatedAt: SITE_CONTENT_UPDATED_AT,
			latestCountryVerified,
			latestUpdateDate: getLatestUpdateDate(),
			paymentUpdatedAt: PAYMENT_CONTENT_UPDATED_AT,
			internetUpdatedAt: INTERNET_CONTENT_UPDATED_AT,
			flightsUpdatedAt: FLIGHTS_CONTENT_UPDATED_AT,
			hotelsUpdatedAt: HOTELS_CONTENT_UPDATED_AT,
			transportUpdatedAt: TRANSPORT_CONTENT_UPDATED_AT,
		}),
		...buildCountrySitemapEntries(countryRecords),
	];
}
