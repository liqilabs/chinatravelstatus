export const SITE_URL = "https://chinatravelstatus.com";
export const SITE_HOST = "chinatravelstatus.com";
export const SITE_NAME = "China Travel Status";
export const SITE_DESCRIPTION =
	"Structured, regularly maintained travel status dashboard for foreign visitors to China.";

export const SITE_METADATA_BASE = new URL(SITE_URL);

export const SITE_CONTENT_UPDATED_AT = "2026-12-07";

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

export function getAbsoluteSiteUrl(path: string): string {
	if (path === "/") {
		return SITE_URL;
	}

	return `${SITE_URL}${path}`;
}
