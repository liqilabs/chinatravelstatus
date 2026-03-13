import type {
	MaintainedTrustMetadata,
	TrustSource,
	TrustVerificationItem,
} from "@/data/non-visa-trust";
import {
	recordBackedSource,
	urlBackedSource,
} from "@/data/non-visa-trust";

export const FLIGHTS_CONTENT_UPDATED_AT = "2026-03-11";

const googleFlightsSources: TrustSource[] = [
	urlBackedSource("Google Flights product page", "https://www.google.com/travel/flights"),
	recordBackedSource("China Travel Status flight-platform review record FL-GFL-2026-03-11"),
];

const skyscannerSources: TrustSource[] = [
	urlBackedSource("Skyscanner flights search page", "https://www.skyscanner.com/flights"),
	recordBackedSource("China Travel Status flight-platform review record FL-SKY-2026-03-11"),
];

const tripComSources: TrustSource[] = [
	urlBackedSource("Trip.com flights booking page", "https://www.trip.com/flights/"),
	recordBackedSource("China Travel Status flight-platform review record FL-TRP-2026-03-11"),
];

const platformSuitabilitySources: TrustSource[] = [
	urlBackedSource("Trip.com flights booking page", "https://www.trip.com/flights/"),
	recordBackedSource("China Travel Status foreign-passport platform review record FL-SUIT-2026-03-11"),
];

const routeSources: TrustSource[] = [
	urlBackedSource("Air China route map", "https://www.airchina.us/US/GB/info-and-services/route-map/"),
	recordBackedSource("China Travel Status route-pattern review record FL-ROUTE-2026-03-11"),
];

const airportSources: TrustSource[] = [
	recordBackedSource("China Travel Status airport review record FL-AIRPORT-2026-03-11"),
	recordBackedSource("China Travel Status gateway coverage batch FL-AIRPORT-BATCH-2026-03-11"),
];

const arrivalSources: TrustSource[] = [
	urlBackedSource(
		"National Immigration Administration: Exit-Entry Border Inspection",
		"https://en.nia.gov.cn/n147423/n147478/n147725/c158388/content.html",
	),
	recordBackedSource("China Travel Status airport-arrival review record FL-ARRIVE-2026-03-11"),
];

const maintained = (
	verificationScope: MaintainedTrustMetadata["verificationScope"],
	sources: TrustSource[],
	covers?: string,
	note?: string,
): MaintainedTrustMetadata => ({
	kind: "maintained",
	sources,
	lastVerified: FLIGHTS_CONTENT_UPDATED_AT,
	verificationScope,
	covers,
	note,
});

export const flightsContent = {
	quickAnswer: [
		"Use Google Flights or Skyscanner to compare fares, then book with the airline or Trip.com",
		"Chinese carriers (Air China, China Southern, China Eastern) often have competitive direct flight prices",
		"Fly into Beijing, Shanghai, or Guangzhou for the most international route options",
		"Avoid Golden Week (Oct 1–7) and Chinese New Year (Jan/Feb) — fares spike significantly",
	],
	platforms: [
		{
			name: "Google Flights",
			url: "https://www.google.com/travel/flights",
			domain: "google.com",
			description: "Search and compare prices across airlines. Useful fare calendar and price tracking. Redirects to airline or OTA to complete booking.",
			trust: {
				label: "Google Flights recommendation basis",
				metadata: maintained(
					"platform_rule",
					googleFlightsSources,
					"Fare search and comparison for flights to China",
					"Useful for search and price tracking, but it does not complete most bookings itself.",
				),
			} satisfies TrustVerificationItem,
		},
		{
			name: "Skyscanner",
			url: "https://www.skyscanner.com/flights",
			domain: "skyscanner.com",
			description: "Compare fares across multiple booking sites. Flexible date search helps find the cheapest travel window. Redirects to provider for booking.",
			trust: {
				label: "Skyscanner recommendation basis",
				metadata: maintained(
					"platform_rule",
					skyscannerSources,
					"Comparing OTA and airline fares across multiple sellers",
					"Useful for price comparison, but final booking quality still depends on the seller you choose.",
				),
			} satisfies TrustVerificationItem,
		},
		{
			name: "Trip.com",
			url: "https://www.trip.com/flights/",
			domain: "trip.com",
			description: "Book directly — strong coverage for China routes and domestic flights. Accepts international credit cards.",
			trust: {
				label: "Trip.com recommendation basis",
				metadata: maintained(
					"platform_rule",
					tripComSources,
					"Direct booking coverage for China routes and domestic flights",
				),
			} satisfies TrustVerificationItem,
		},
	],
	bookingTips: [
		"Compare early and stay flexible on dates — this matters more than booking at a specific time window",
		"Chinese carriers (Air China, China Southern, China Eastern) often have competitive direct flight prices",
		"Consider flying into Shanghai or Beijing for the most flight options",
		"Use Trip.com for domestic flights within China — it accepts international cards and has good coverage",
		"Avoid Chinese public holidays (Golden Week: Oct 1–7, Chinese New Year: Jan/Feb) when prices spike",
		"Check visa requirements before booking — ensure your entry plan is confirmed",
	],
	directRoutes: [
		{ region: "North America", examples: "Los Angeles, San Francisco, New York, Vancouver, Toronto", destinations: "Beijing, Shanghai", note: "Nonstop options exist on Chinese and some foreign carriers; routes vary by season and airline" },
		{ region: "Europe", examples: "London, Paris, Frankfurt, Amsterdam, Helsinki", destinations: "Beijing, Shanghai", note: "Nonstop options on Chinese and European carriers; Helsinki is a common short-connection hub" },
		{ region: "Southeast Asia", examples: "Singapore, Bangkok, Kuala Lumpur, Manila", destinations: "Beijing, Shanghai, Guangzhou, Chengdu", note: "Short-haul routes with nonstop options; budget carriers available on some routes" },
		{ region: "Oceania", examples: "Sydney, Melbourne, Auckland", destinations: "Shanghai, Guangzhou", note: "Some nonstop routes available; one-stop via Asian hubs is common" },
		{ region: "Middle East / South Asia", examples: "Dubai, Delhi, Mumbai", destinations: "Beijing, Shanghai, Guangzhou", note: "One-stop via Gulf hubs (Dubai, Doha) is the most common routing" },
	],
	airlines: [
		{ name: "Air China", type: "Major (flag carrier)", domain: "airchina.com", description: "China's flag carrier. Hub: Beijing. Star Alliance member. Extensive international network." },
		{ name: "China Southern", type: "Major", domain: "csair.com", description: "One of China's major carriers. Hub: Guangzhou. Strong coverage to Southeast Asia and Oceania." },
		{ name: "China Eastern", type: "Major", domain: "ceair.com", description: "Hub: Shanghai. SkyTeam member. Serves many Asian destinations." },
		{ name: "Hainan Airlines", type: "Major (private)", domain: "hainanairlines.com", description: "Hub: Haikou / Beijing. Has operated several long-haul international routes, including to North America." },
		{ name: "Spring Airlines", type: "Budget", domain: "ch.com", description: "Major low-cost carrier in China. Domestic and short-haul Asian routes. No-frills pricing." },
	],
	arrivalGuide: [
		"After landing, follow signs to Immigration / Border Control (入境检查)",
		"Have your passport, completed arrival card, and visa/entry permit ready",
		"At immigration, biometrics (fingerprints) are collected for most foreign nationals",
		"Proceed to baggage claim — screens show your flight's carousel number",
		"Pass through Customs (海关) — use the green channel if you have nothing to declare",
		"Exit to the arrivals hall — look for airport metro/express, taxi queues, or ride-hailing pickup points",
		"Several major airports (PEK, PVG, CAN, TFU) have metro/train connections to the city center",
	],
	majorAirports: [
		{ city: "Beijing", airports: "PEK (Capital), PKX (Daxing)", hub: "Northern China", note: "PEK: most international flights. PKX: newer, growing international routes" },
		{ city: "Shanghai", airports: "PVG (Pudong), SHA (Hongqiao)", hub: "Eastern China", note: "PVG: international flights. SHA: domestic and short-haul Asian routes" },
		{ city: "Guangzhou", airports: "CAN (Baiyun)", hub: "Southern China", note: "Major hub for Southeast Asia connections" },
		{ city: "Chengdu", airports: "TFU (Tianfu), CTU (Shuangliu)", hub: "Western China", note: "TFU handles most international flights; CTU is mainly domestic" },
		{ city: "Shenzhen", airports: "SZX (Bao'an)", hub: "Guangdong / Hong Kong gateway", note: "Alternative to Hong Kong; good for Guangdong destinations" },
	],
	trust: {
		passportSuitability: {
			label: "Foreign-passport suitability for listed booking platforms",
			metadata: maintained(
				"maintained_practical_guidance",
				platformSuitabilitySources,
				"Why these platforms are the safest default options for foreign-passport travelers",
				"Suitability guidance is maintained from current platform behavior and support coverage, not from an official border-policy source.",
			),
		} satisfies TrustVerificationItem,
		directRoutes: {
			label: "Representative direct-route guidance",
			metadata: maintained(
				"maintained_practical_guidance",
				routeSources,
				"Representative nonstop route patterns by major region",
				"These are planning examples, not a live schedule feed.",
			),
		} satisfies TrustVerificationItem,
		majorAirports: {
			label: "Major airport and gateway planning guidance",
			metadata: maintained(
				"maintained_practical_guidance",
				airportSources,
				"Which airports function as the main international gateways for trip planning",
			),
		} satisfies TrustVerificationItem,
		arrivalGuide: {
			label: "Airport arrival process guidance",
			metadata: maintained(
				"maintained_practical_guidance",
				arrivalSources,
				"Typical immigration, baggage, customs, and onward-transfer flow",
			),
		} satisfies TrustVerificationItem,
	},
	faq: [
		{
			question: "What's the cheapest way to fly to China?",
			answer: "Compare prices on Google Flights and Skyscanner to find the best fare, then book directly with the airline or through Trip.com. Avoiding peak holidays and staying flexible on dates helps. Chinese carriers often have competitive fares on direct routes.",
		},
		{
			question: "Can I book domestic flights with an international card?",
			answer: "Yes. Trip.com accepts international credit cards and has good coverage for domestic China routes. You can also search on Google Flights or Skyscanner and book through the airline or provider they redirect you to.",
		},
		{
			question: "Do I need to print my ticket?",
			answer: "No, e-tickets work at all Chinese airports. You'll need your passport to check in at the counter. Some airports and airlines offer self-service kiosks, but availability for foreign passports varies — don't rely on it.",
		},
		{
			question: "Should I fly direct or connect through a hub?",
			answer: "Nonstop flights to China exist from many major cities, but availability varies by season and airline. If no direct route works, common connecting hubs include Seoul (ICN), Tokyo (NRT), Hong Kong (HKG), and Singapore (SIN). Gulf carriers offer one-stop options via Dubai or Doha.",
		},
	],
};
