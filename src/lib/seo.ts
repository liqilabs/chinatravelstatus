export const SITE_URL = "https://chinatravelstatus.com";
export const SITE_HOST = "chinatravelstatus.com";

export const SITE_METADATA_BASE = new URL(SITE_URL);

export const SITE_CONTENT_UPDATED_AT = "2026-03-11";

export function normalizeHost(host: string | null): string {
	if (!host) {
		return "";
	}

	return host.toLowerCase().replace(/:\d+$/, "");
}

export function isProductionHost(host: string | null): boolean {
	const normalized = normalizeHost(host);
	return normalized === SITE_HOST || normalized === `www.${SITE_HOST}`;
}
