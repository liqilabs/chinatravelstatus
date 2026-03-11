export const flightsContent = {
	platforms: [
		{
			name: "Google Flights",
			url: "https://www.google.com/travel/flights",
			domain: "google.com",
			description: "Best for comparing prices across airlines. Excellent fare calendar and price tracking.",
		},
		{
			name: "Skyscanner",
			url: "https://www.skyscanner.com",
			domain: "skyscanner.com",
			description: "Good for finding the cheapest dates to fly. Shows results from multiple booking sites.",
		},
		{
			name: "Trip.com",
			url: "https://www.trip.com",
			domain: "trip.com",
			description: "Best for booking Chinese domestic flights. Often has exclusive deals on Chinese carriers.",
		},
	],
	bookingTips: [
		"Book 2–3 months in advance for the best international fares",
		"Chinese carriers (Air China, China Southern, China Eastern) often have competitive direct flight prices",
		"Consider flying into Shanghai or Beijing for the most flight options",
		"Domestic flights within China are affordable — use Trip.com or Ctrip for booking",
		"Avoid Chinese public holidays (Golden Week: Oct 1–7, Chinese New Year: Jan/Feb) when prices spike",
		"Check visa requirements before booking — ensure your entry plan is confirmed",
	],
	majorAirports: [
		{ city: "Beijing", airports: "PEK (Capital), PKX (Daxing)", hub: "Northern China" },
		{ city: "Shanghai", airports: "PVG (Pudong), SHA (Hongqiao)", hub: "Eastern China" },
		{ city: "Guangzhou", airports: "CAN (Baiyun)", hub: "Southern China" },
		{ city: "Chengdu", airports: "TFU (Tianfu), CTU (Shuangliu)", hub: "Western China" },
		{ city: "Shenzhen", airports: "SZX (Bao'an)", hub: "Guangdong / Hong Kong gateway" },
	],
	faq: [
		{
			question: "What's the cheapest way to fly to China?",
			answer: "Compare prices on Google Flights and Skyscanner. Chinese carriers often offer competitive fares. Flying mid-week and avoiding peak holidays saves significantly.",
		},
		{
			question: "Can I book domestic flights with an international card?",
			answer: "Yes, Trip.com and Ctrip accept international credit cards. You can also book through Skyscanner or Google Flights for domestic routes.",
		},
		{
			question: "Do I need to print my ticket?",
			answer: "No, e-tickets work at all Chinese airports. You'll need your passport to check in. Many airports now support self-service kiosks for international travelers.",
		},
	],
};
