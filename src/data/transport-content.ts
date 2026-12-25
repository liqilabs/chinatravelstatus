import type {
	MaintainedTrustMetadata,
	TrustSource,
	TrustVerificationItem,
} from "@/data/non-visa-trust";
import {
	recordBackedSource,
	urlBackedSource,
} from "@/data/non-visa-trust";

const BASE_TRANSPORT_VERIFIED_AT = "2026-12-07";
const RAIL_NUMBERING_VERIFIED_AT = "2026-12-25";
export const TRANSPORT_CONTENT_UPDATED_AT = RAIL_NUMBERING_VERIFIED_AT;
export const RAIL_NUMBERING_NOTICE_URL = "https://www.12306.cn/mormhweb/zxdt/202611/t20261105_46591.html?tab=t2";
export const RAIL_TIMETABLE_REPORT_URL = "https://www.suzhou.gov.cn/szsrmzf/mszx/202612/bbbbb9a1434241f8b5d04bd45537a9c0.shtml";

const railwaySources: TrustSource[] = [
	urlBackedSource("China Railway 12306 English booking channels", "https://www.12306.cn/en/index.html"),
	urlBackedSource("Trip.com train booking help", "https://www.trip.com/trains/"),
];

const metroSources: TrustSource[] = [
	recordBackedSource("China Travel Status metro review record TR-METRO-2026-12-07"),
	urlBackedSource("Beijing Subway English guide", "https://www.bjsubway.com/en/"),
];

const domesticFlightSources: TrustSource[] = [
	urlBackedSource("Trip.com flights booking page", "https://www.trip.com/flights/"),
	recordBackedSource("China Travel Status domestic-flight review record TR-FLT-2026-12-07"),
];

const maintained = (
	verificationScope: MaintainedTrustMetadata["verificationScope"],
	sources: TrustSource[],
	covers?: string,
	note?: string,
): MaintainedTrustMetadata => ({
	kind: "maintained",
	sources,
	lastVerified: BASE_TRANSPORT_VERIFIED_AT,
	verificationScope,
	covers,
	note,
});

const transportTrust = {
	railBooking: {
		label: "12306 and Trip.com foreign-passport rail booking",
		metadata: maintained(
			"platform_rule",
			railwaySources,
			"Foreign-passport ticket booking and passport matching requirements",
		),
	} satisfies TrustVerificationItem,
	railNumbering: {
		label: "December 28 railway timetable and train-number changes",
		metadata: {
			kind: "maintained",
			sources: [
				urlBackedSource("China Railway 12306 train-number reform notice", RAIL_NUMBERING_NOTICE_URL),
				urlBackedSource("Suzhou government: nationwide railway timetable from December 28", RAIL_TIMETABLE_REPORT_URL),
			],
			lastVerified: RAIL_NUMBERING_VERIFIED_AT,
			verificationScope: "official_policy",
			covers: "New train-number prefixes and effective date for the nationwide timetable",
		},
	} satisfies TrustVerificationItem,
	metroAccess: {
		label: "Metro access in major cities",
		metadata: maintained(
			"maintained_practical_guidance",
			metroSources,
			"Typical foreign-card, QR, and ticket-machine options by major city",
			"City-level payment and gate access can change, so this is maintained guidance rather than a nationwide operator guarantee.",
		),
	} satisfies TrustVerificationItem,
	domesticFlights: {
		label: "Domestic-flight booking with foreign passports",
		metadata: maintained(
			"platform_rule",
			domesticFlightSources,
			"Booking-channel suitability and passport-entry expectations",
		),
	} satisfies TrustVerificationItem,
} as const;

export const transportContent = {
	quickAnswer: [
		"Use the official 12306 English site or Trip.com for high-speed rail booking.",
		"Use Trip.com or airline sites for domestic flights inside China.",
		"Metro systems in major cities are generally easy for foreigners, using Alipay QR, bank-card tap, or single tickets depending on the city.",
		"DiDi is the easiest taxi alternative because it shows the fare in advance and supports English.",
		"Keep your passport details handy for rail, flight, and hotel bookings inside China.",
	],
	statusOverview: [
		{ name: "High-speed rail", status: "available" as const, icon: "🚄" },
		{ name: "Metro access in major cities", status: "available" as const, icon: "🚇" },
		{ name: "DiDi English app", status: "available" as const, icon: "🚕" },
		{ name: "Street taxis", status: "partial" as const, icon: "🚖" },
		{ name: "Domestic flights", status: "available" as const, icon: "✈️" },
	],
	railBookingSteps: [
		"Create an account on the 12306 English website / app or book through Trip.com if you want simpler support.",
		"Enter your passport details exactly as shown on your document and complete identity verification early.",
		"Search for your exact travel date and city or station pair. Compare departure and arrival stations, travel time, train type, and fare, rather than relying on the train-number prefix alone.",
		"Pay with an international card where supported, or use Alipay / WeChat Pay if already set up.",
		"At the station, use your passport as your travel document and arrive early for security and platform checks.",
	],
	railNumberingGuide: [
		"From December 28, 2026 (00:00 China time), the new nationwide timetable uses G, T and K prefixes for high-speed passenger trains under the new numbering system: G for up to 350 km/h, T for up to 300 km/h, and K for 200–250 km/h. D identifies power-concentrated EMU services, C intercity services, and S suburban services.",
		"Train numbers and schedules may change on the transition date. If you have already booked, check your order and current station notices for the actual train and departure time. Do not cancel or rebook just because the train number changes.",
	],
	metroCities: [
		{
			city: "Beijing",
			commonOptions: "Foreign bank-card tap, Alipay transport QR, or single ticket",
			notes: "Large network, English signs at major stations, airport express available.",
		},
		{
			city: "Shanghai",
			commonOptions: "Alipay or city transport QR, bank-card tap on supported lines, or single ticket",
			notes: "Very foreign-friendly. Metro, airport line, maglev, and ferry connections are strong.",
		},
		{
			city: "Guangzhou / Shenzhen",
			commonOptions: "Alipay metro QR or single ticket",
			notes: "Reliable metro systems. Useful for airport access and cross-city business districts.",
		},
		{
			city: "Chengdu / Xi'an",
			commonOptions: "QR code or ticket machine",
			notes: "Easy for sightseeing. Keep station names in Chinese for backup.",
		},
	],
	rideHailing: [
		{
			name: "DiDi",
			description:
				"The simplest option for most visitors. English interface, fare estimate, and pickup pin reduce miscommunication.",
		},
		{
			name: "Street taxis",
			description:
				"Still workable, but some drivers prefer cash or local mobile payment. Keep your destination in Chinese and use official taxi queues at airports and stations.",
		},
	],
	airportTransfers: [
		{
			title: "Airport express / metro",
			description:
				"Usually the cheapest and most predictable option in tier-1 cities. Best when you travel light and your hotel is near a station.",
		},
		{
			title: "Official taxi queue",
			description:
				"Best for late arrivals, heavy luggage, or hotels far from rail transit. Avoid touts inside arrivals halls.",
		},
		{
			title: "DiDi pickup",
			description:
				"Often cheaper than airport taxis, but pickup points can be harder to find at very large airports. Follow app signs carefully.",
		},
	],
	domesticFlightsGuide: [
		"Use Trip.com or the airline's own site if you need a simpler foreign-passport booking flow inside China.",
		"Enter your passport details exactly as shown on your document and keep the same document for check-in.",
		"International cards usually work on Trip.com, but budget carrier payment options can vary by airline.",
	],
	practicalTips: [
		"Save your hotel name and address in Chinese characters before landing.",
		"During major holidays, book intercity trains and flights as early as possible.",
		"Large stations require passport checks and security screening, so arrive earlier than you would in Europe or North America.",
		"Keep one backup payment method ready in case a kiosk or transit gate rejects your foreign card.",
	],
	trust: transportTrust,
	faq: [
		{
			question: "Can foreigners book high-speed rail tickets in China?",
			answer:
				"Yes. Foreign travelers can book through China Railway's 12306 English website or app, or through Trip.com for a simpler interface and customer support. Your passport details must match exactly.",
		},
		{
			question: "Is DiDi easier than taking a regular taxi?",
			answer:
				"Usually yes. DiDi shows the fare estimate, pickup point, and route in the app, which reduces language friction. Regular taxis still work, but payment and communication are less predictable.",
		},
		{
			question: "Can I use metro systems without a local bank card?",
			answer:
				"Yes in many major cities. Foreign travelers can often buy single tickets, and some city systems also support Alipay transport QR or direct bank-card tap depending on local rules.",
		},
		{
			question: "Should I fly or take high-speed rail inside China?",
			answer:
				"For city pairs connected by fast rail, high-speed trains are often easier because stations are closer to city centers and boarding is simpler. Flights make more sense for very long distances or western routes with weaker rail coverage.",
		},
	],
};
