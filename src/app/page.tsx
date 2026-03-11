import { headers } from "next/headers";
import { HomePage } from "@/components/HomePage";
import { countries, normalizeCountryCode } from "@/data/countries";
import { getRecentUpdates } from "@/data/updates-content";

export default async function Home() {
	const headersList = await headers();
	const geoCountry = headersList.get("cf-ipcountry");
	// Only pass geo country if it's in our supported list
	const normalized = geoCountry ? normalizeCountryCode(geoCountry) : null;
	const detectedCountry = normalized && countries[normalized] ? normalized : null;
	const recentUpdates = getRecentUpdates(30).slice(0, 5);

	return <HomePage detectedCountry={detectedCountry} recentUpdates={recentUpdates} />;
}
