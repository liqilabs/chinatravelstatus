import { getAbsoluteSiteUrl, SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo";

export function faqPageJsonLd(
	faq: { question: string; answer: string }[],
): string {
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faq.map((item) => ({
			"@type": "Question",
			name: item.question,
			acceptedAnswer: {
				"@type": "Answer",
				text: item.answer,
			},
		})),
	};
	return JSON.stringify(jsonLd);
}

export function webSiteJsonLd(): string {
	return JSON.stringify({
		"@context": "https://schema.org",
		"@type": "WebSite",
		name: SITE_NAME,
		url: getAbsoluteSiteUrl("/"),
		description: SITE_DESCRIPTION,
	});
}

export function organizationJsonLd(): string {
	return JSON.stringify({
		"@context": "https://schema.org",
		"@type": "Organization",
		name: SITE_NAME,
		url: getAbsoluteSiteUrl("/"),
		logo: getAbsoluteSiteUrl("/logo.svg"),
	});
}

export function breadcrumbJsonLd(
	items: { name: string; path: string }[],
): string {
	return JSON.stringify({
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: items.map((item, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: item.name,
			item: getAbsoluteSiteUrl(item.path),
		})),
	});
}

export function itemListJsonLd(
	items: { name: string; path: string }[],
): string {
	return JSON.stringify({
		"@context": "https://schema.org",
		"@type": "ItemList",
		itemListOrder: "https://schema.org/ItemListUnordered",
		numberOfItems: items.length,
		itemListElement: items.map((item, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: item.name,
			url: getAbsoluteSiteUrl(item.path),
		})),
	});
}
