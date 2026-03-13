import type {
	MaintainedTrustMetadata,
	TrustSource,
	TrustVerificationItem,
} from "@/data/non-visa-trust";
import {
	recordBackedSource,
	urlBackedSource,
} from "@/data/non-visa-trust";

export const HOTELS_CONTENT_UPDATED_AT = "2026-03-11";

const registrationPolicySources: TrustSource[] = [
	urlBackedSource(
		"National Immigration Administration: Regulations on Filing Accommodation Registration for Foreigners",
		"https://en.nia.gov.cn/n147423/n147478/n147715/c158241/content.html",
	),
	urlBackedSource(
		"National Immigration Administration: Policy interpretation on accommodation registration",
		"https://en.nia.gov.cn/n147418/n147463/c156110/content.html",
	),
	recordBackedSource("China Travel Status hotel-policy review record HT-POL-2026-03-11"),
];

const foreignGuestWarningSources: TrustSource[] = [
	recordBackedSource("China Travel Status property-check review record HT-WARN-2026-03-11"),
	recordBackedSource("China Travel Status foreign-guest experience batch HT-GUEST-BATCH-2026-03-11"),
];

const tripComSources: TrustSource[] = [
	urlBackedSource("Trip.com hotels booking page", "https://www.trip.com/hotels/"),
	recordBackedSource("China Travel Status hotel-platform review record HT-TRP-2026-03-11"),
];

const bookingSources: TrustSource[] = [
	urlBackedSource("Booking.com China accommodation page", "https://www.booking.com/country/cn.html"),
	recordBackedSource("China Travel Status hotel-platform review record HT-BKG-2026-03-11"),
];

const agodaSources: TrustSource[] = [
	urlBackedSource("Agoda China hotels page", "https://www.agoda.com/country/china.html"),
	recordBackedSource("China Travel Status hotel-platform review record HT-AGO-2026-03-11"),
];

const maintained = (
	verificationScope: MaintainedTrustMetadata["verificationScope"],
	sources: TrustSource[],
	covers?: string,
	note?: string,
): MaintainedTrustMetadata => ({
	kind: "maintained",
	sources,
	lastVerified: HOTELS_CONTENT_UPDATED_AT,
	verificationScope,
	covers,
	note,
});

export const hotelsContent = {
	quickAnswer: [
		"Hotels in China should accept and register foreign guests, but some front desks still cannot process foreign-passport check-in smoothly.",
		"Trip.com is usually the easiest place to find properties with recent foreign-guest reviews and support.",
		"Budget hostels, guesthouses, and short rentals need extra confirmation before arrival.",
	],
	foreignGuestWarning:
		"Policy and reality do not always match. Some hotels still refuse or mishandle foreign-passport check-in even though they should be able to register foreign guests.",
	platforms: [
		{
			name: "Trip.com",
			url: "https://www.trip.com/hotels/",
			domain: "trip.com",
			description: "Usually the easiest booking option for many foreign travelers in China, with English support and international card payment.",
			trust: {
				label: "Trip.com recommendation basis",
				metadata: maintained(
					"platform_rule",
					tripComSources,
					"English-friendly booking flow and international-card support",
				),
			} satisfies TrustVerificationItem,
		},
		{
			name: "Booking.com",
			url: "https://www.booking.com/country/cn.html",
			domain: "booking.com",
			description: "Good selection in major cities. Often easier to find foreign-guest-friendly properties here, especially with free cancellation.",
			trust: {
				label: "Booking.com recommendation basis",
				metadata: maintained(
					"platform_rule",
					bookingSources,
					"Global hotel inventory and easier foreign-guest filtering in major cities",
				),
			} satisfies TrustVerificationItem,
		},
		{
			name: "Agoda",
			url: "https://www.agoda.com/country/china.html",
			domain: "agoda.com",
			description: "Strong in Asia-Pacific. Useful for price comparison on mid-range hotels and flexible booking options.",
			trust: {
				label: "Agoda recommendation basis",
				metadata: maintained(
					"platform_rule",
					agodaSources,
					"Asia-focused pricing and flexible booking comparisons",
				),
			} satisfies TrustVerificationItem,
		},
	],
	checkInGuide: [
		"Bring your passport — it's required for hotel check-in (Chinese law requires registration)",
		"Hotels should register your stay with local police as part of normal check-in",
		"Check-in time is typically 2:00 PM, check-out by 12:00 PM",
		"Many international-standard hotels in major cities have English-speaking staff",
		"If the front desk seems unsure about foreign registration, show your booking and ask them to confirm they can complete passport registration",
		"A refundable deposit may be required (cash or card hold)",
	],
	hotelTypes: [
		{ type: "International chains", foreignFriendly: "Usually", priceRange: "$80–300/night", notes: "Generally the smoothest option in major cities" },
		{ type: "Chinese chain hotels", foreignFriendly: "Usually", priceRange: "$20–50/night", notes: "Hanting, Home Inn, JI Hotel — verify before booking" },
		{ type: "Boutique hotels", foreignFriendly: "Usually", priceRange: "$50–200/night", notes: "Check reviews from foreign travelers" },
		{ type: "Budget hostels", foreignFriendly: "Sometimes", priceRange: "$8–25/night", notes: "Confirm recent foreign-passport check-in before booking" },
		{ type: "Short rentals", foreignFriendly: "Varies", priceRange: "$30–80/night", notes: "Host must register you, so hotels are usually the safer default" },
	],
	budgetStays: [
		{
			title: "Budget hostels and guesthouses",
			description:
				"These can be much cheaper than chain hotels, but foreign-passport check-in is less consistent. Look for recent reviews from international travelers and message the property before arrival.",
		},
		{
			title: "Airbnb status in China",
			description:
				"Airbnb ended its domestic China listings in 2022. Short-rental alternatives still exist, but hosts must register foreign guests correctly, so they are less reliable than hotels for most tourists.",
		},
	],
	tippingNote:
		"Tipping is not expected in China. Standard hotels, taxis, and everyday restaurants do not expect tips, though some high-end international hotels may accept one.",
	trust: {
		foreignGuestPolicy: {
			label: "Foreign-guest accommodation registration policy",
			metadata: maintained(
				"official_policy",
				registrationPolicySources,
				"Hotels and hosts registering foreign guests",
			),
		} satisfies TrustVerificationItem,
		foreignGuestWarning: {
			label: "Practical warning on foreign-passport check-in",
			metadata: maintained(
				"maintained_practical_guidance",
				foreignGuestWarningSources,
				"Why some properties still mishandle foreign-passport check-in",
				"This is maintained practice guidance and does not mean every property on a platform will accept foreign guests.",
			),
		} satisfies TrustVerificationItem,
	},
	faq: [
		{
			question: "Why can't I stay at any hotel in China?",
			answer: "In policy, hotels should accept and register foreign guests. In practice, some budget, rural, or poorly trained properties still refuse foreign-passport check-in or handle it badly. Check recent foreign-guest reviews and confirm before arrival.",
		},
		{
			question: "Do I need to register with police?",
			answer: "Yes, but hotels do this automatically at check-in. If you stay with friends or in a private residence, your host must register you at the local police station within 24 hours.",
		},
		{
			question: "Can I use Airbnb in China?",
			answer: "Airbnb exited China in 2022. Local short-rental alternatives exist, but hosts must register foreign guests with police correctly. Hotels are still the safer default for most tourists.",
		},
		{
			question: "How much do hotels cost in China?",
			answer: "Budget Chinese chains (Hanting, Home Inn) start around $20–40/night, mid-range boutique hotels $50–120/night, and international chains (Hilton, Marriott) $80–300/night. Hostel dorm beds can be as low as $8–15/night. Prices vary by city and season and are often lower outside tier-1 cities (Beijing, Shanghai, Guangzhou, Shenzhen).",
		},
		{
			question: "Should I tip hotel staff in China?",
			answer: "Usually no. Tipping is not customary in China, and standard hotels do not expect it. In some luxury international hotels, tipping may be accepted but is still optional.",
		},
	],
};
