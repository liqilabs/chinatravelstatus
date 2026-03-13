import { countries, countryList, normalizeCountryCode } from "@/data/countries";
import { getBestEntryMethod } from "@/data/rules";

export type VisaPolicyClusterId =
	| "unilateral"
	| "bilateral"
	| "transit"
	| "visa-required";

export interface CountryGuideLink {
	code: string;
	name: string;
	emoji: string;
	href: string;
}

export interface VisaPolicyCluster {
	id: VisaPolicyClusterId;
	title: string;
	description: string;
	countries: CountryGuideLink[];
}

export const topCountryGuideCodes = [
	"US",
	"GB",
	"CA",
	"AU",
	"JP",
	"SG",
	"TH",
	"DE",
] as const;

export const coreGuideLinks = [
	{
		href: "/payment",
		label: "Payment guide",
		description: "Cards, Alipay, WeChat Pay, and cash backup",
	},
	{
		href: "/internet",
		label: "Internet guide",
		description: "eSIM, blocked apps, and roaming setup",
	},
	{
		href: "/flights",
		label: "Flights guide",
		description: "How to compare and book flights to China",
	},
	{
		href: "/hotels",
		label: "Hotels guide",
		description: "Foreign guest check-in and booking tips",
	},
	{
		href: "/transport",
		label: "Transport guide",
		description: "Trains, metro, DiDi, and airport transfers",
	},
	{
		href: "/updates",
		label: "Travel updates",
		description: "Policy and service changes that affect trips",
	},
] as const;

export const homepageCoreGuideLinks = [
	{
		href: "/payment",
		label: "Payment guide",
		description: "Cards, Alipay, WeChat Pay, and cash backup",
	},
	{
		href: "/internet",
		label: "Internet guide",
		description: "eSIM, blocked apps, and roaming setup",
	},
	{
		href: "/flights",
		label: "Flights guide",
		description: "How to compare and book flights to China",
	},
	{
		href: "/hotels",
		label: "Hotels guide",
		description: "Foreign guest check-in and booking tips",
	},
	{
		href: "/transport",
		label: "Transport guide",
		description: "Trains, metro, DiDi, and airport transfers",
	},
	{
		href: "/visa",
		label: "Visa guide",
		description: "Passport-specific China entry rules and policy types",
	},
	{
		href: "/updates",
		label: "Travel updates",
		description: "Policy and service changes that affect trips",
	},
] as const;

export const homepageSeoGuideLinks = homepageCoreGuideLinks.filter(
	(link) => link.href !== "/updates",
);

function getTopCountryRank(code: string): number {
	const index = topCountryGuideCodes.indexOf(code as (typeof topCountryGuideCodes)[number]);
	return index === -1 ? Number.POSITIVE_INFINITY : index;
}

function compareCountryGuideLinksByTopRank(a: CountryGuideLink, b: CountryGuideLink): number {
	const rankDelta = getTopCountryRank(a.code) - getTopCountryRank(b.code);
	if (rankDelta !== 0) {
		return rankDelta;
	}
	return a.name.localeCompare(b.name);
}

function compareCountryGuideLinksAlphabetically(a: CountryGuideLink, b: CountryGuideLink): number {
	return a.name.localeCompare(b.name);
}

function compareCountryGuideLinksByCanonicalKey(
	a: CountryGuideLink,
	b: CountryGuideLink,
): number {
	return normalizeCountryCode(a.code).localeCompare(normalizeCountryCode(b.code));
}

export function getCountryGuideHref(code: string): string {
	return `/visa/${normalizeCountryCode(code)}`;
}

export function getCountryGuideLink(code: string): CountryGuideLink {
	const country = countries[normalizeCountryCode(code)];
	return {
		code: country.code,
		name: country.name,
		emoji: country.emoji,
		href: getCountryGuideHref(country.code),
	};
}

export function getVisaPolicyClusterId(code: string): VisaPolicyClusterId {
	const country = countries[normalizeCountryCode(code)];
	if (country.visaFree.eligible && country.visaFree.type === "unilateral") {
		return "unilateral";
	}
	if (country.visaFree.eligible && country.visaFree.type === "bilateral") {
		return "bilateral";
	}
	if (country.transitVisaFree.eligible) {
		return "transit";
	}
	return "visa-required";
}

function getAllCountryGuideLinks(): CountryGuideLink[] {
	return countryList.map((country) => getCountryGuideLink(country.code));
}

export function getAllCountryGuides(): CountryGuideLink[] {
	return getAllCountryGuideLinks();
}

export function getTopCountryGuides(limit = topCountryGuideCodes.length): CountryGuideLink[] {
	return getAllCountryGuideLinks()
		.filter((country) => topCountryGuideCodes.includes(country.code as (typeof topCountryGuideCodes)[number]))
		.sort(compareCountryGuideLinksByTopRank)
		.slice(0, limit);
}

export function getVisaPolicyClusters(): VisaPolicyCluster[] {
	const countryLinks = getAllCountryGuideLinks();

	const clusters: Omit<VisaPolicyCluster, "countries">[] = [
		{
			id: "unilateral",
			title: "30-day unilateral visa-free",
			description: "Temporary visa-free entry for ordinary passport holders.",
		},
		{
			id: "bilateral",
			title: "Bilateral mutual visa-free",
			description: "Longer-term mutual visa exemption agreements.",
		},
		{
			id: "transit",
			title: "240-hour transit visa-free",
			description: "Transit-only entry with onward-ticket requirements.",
		},
		{
			id: "visa-required",
			title: "Regular visa required",
			description: "Apply before travel through embassy or consulate channels.",
		},
	];

		return clusters.map((cluster) => ({
			...cluster,
			countries: countryLinks
				.filter((country) => getVisaPolicyClusterId(country.code) === cluster.id)
				.sort(compareCountryGuideLinksAlphabetically),
		}));
}

export function getRelatedCountryGuides(
	currentCode: string,
	limit = 4,
): CountryGuideLink[] {
	const normalized = normalizeCountryCode(currentCode);
	const currentCountry = countries[normalized];
	if (!currentCountry) {
		return [];
	}

	const currentClusterId = getVisaPolicyClusterId(currentCountry.code);
	const currentBestMethodPriority = getBestEntryMethod(currentCountry).priority;
	const availableGuides = getAllCountryGuideLinks().filter(
		(country) => normalizeCountryCode(country.code) !== normalized,
	);

	const sameClusterGuides = availableGuides.filter(
		(country) => getVisaPolicyClusterId(country.code) === currentClusterId,
	);

	const fallbackGuides =
		sameClusterGuides.length >= limit
			? []
			: availableGuides.filter(
					(country) =>
						!sameClusterGuides.some(
							(candidate) =>
								normalizeCountryCode(candidate.code) ===
								normalizeCountryCode(country.code),
						) &&
						getBestEntryMethod(countries[normalizeCountryCode(country.code)]).priority ===
							currentBestMethodPriority,
				);

	return [...sameClusterGuides, ...fallbackGuides]
		.sort(compareCountryGuideLinksByCanonicalKey)
		.slice(0, limit);
}
