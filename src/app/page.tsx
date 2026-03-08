import { headers } from "next/headers";
import { HomePage } from "@/components/HomePage";
import { countries, normalizeCountryCode } from "@/data/countries";

export default async function Home() {
	const headersList = await headers();
	const geoCountry = headersList.get("cf-ipcountry");
	// Only pass geo country if it's in our supported list
	const normalized = geoCountry ? normalizeCountryCode(geoCountry) : null;
	const detectedCountry = normalized && countries[normalized] ? normalized : null;

	return <HomePage detectedCountry={detectedCountry} />;
}
