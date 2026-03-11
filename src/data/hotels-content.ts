export const hotelsContent = {
	foreignGuestWarning:
		"Not all hotels in China are licensed to accept foreign guests. Budget hostels and small guesthouses may refuse foreign passport holders. Always confirm before booking.",
	platforms: [
		{
			name: "Trip.com / Ctrip",
			url: "https://www.trip.com",
			domain: "trip.com",
			description: "Best overall for China hotels. Clearly marks foreign-guest-friendly properties. Book with international card.",
		},
		{
			name: "Booking.com",
			url: "https://www.booking.com",
			domain: "booking.com",
			description: "Good selection in major cities. Properties listed here generally accept foreigners. Free cancellation options available.",
		},
		{
			name: "Agoda",
			url: "https://www.agoda.com",
			domain: "agoda.com",
			description: "Strong in Asia-Pacific. Competitive prices for mid-range hotels. Accepts international cards.",
		},
	],
	checkInGuide: [
		"Bring your passport — it's required for hotel check-in (Chinese law requires registration)",
		"Hotels will photocopy your passport and register you with local police (normal procedure)",
		"Check-in time is typically 2:00 PM, check-out by 12:00 PM",
		"Most international-standard hotels have English-speaking staff",
		"A refundable deposit may be required (cash or card hold)",
	],
	hotelTypes: [
		{ type: "International chains", foreignFriendly: "Always", priceRange: "$80–300/night", notes: "Hilton, Marriott, IHG — reliable for foreigners" },
		{ type: "Chinese chain hotels", foreignFriendly: "Usually", priceRange: "$20–50/night", notes: "Hanting, Home Inn, JI Hotel — verify before booking" },
		{ type: "Boutique hotels", foreignFriendly: "Usually", priceRange: "$50–200/night", notes: "Check reviews from foreign travelers" },
		{ type: "Budget hostels", foreignFriendly: "Sometimes", priceRange: "$8–25/night", notes: "Must verify foreign guest license" },
		{ type: "Airbnb / Short rentals", foreignFriendly: "Varies", priceRange: "$30–80/night", notes: "Host must register you — many don't" },
	],
	faq: [
		{
			question: "Why can't I stay at any hotel in China?",
			answer: "Chinese law requires hotels to have a specific license to accommodate foreign guests. Budget and rural properties often lack this license. Book through Trip.com or Booking.com to filter for foreign-guest-friendly hotels.",
		},
		{
			question: "Do I need to register with police?",
			answer: "Yes, but hotels do this automatically at check-in. If you stay with friends or in a private residence, your host must register you at the local police station within 24 hours.",
		},
		{
			question: "Can I use Airbnb in China?",
			answer: "Airbnb exited China in 2022. Local alternatives exist, but hosts must register foreign guests with police. Many hosts won't do this. Hotels are recommended for most tourists.",
		},
		{
			question: "How much do hotels cost in China?",
			answer: "Budget Chinese chains (Hanting, Home Inn) start around $20–40/night, mid-range boutique hotels $50–120/night, and international chains (Hilton, Marriott) $80–300/night. Hostel dorm beds can be as low as $8–15/night. Prices vary by city and season — expect 30–50% lower outside tier-1 cities (Beijing, Shanghai, Guangzhou, Shenzhen).",
		},
	],
};
