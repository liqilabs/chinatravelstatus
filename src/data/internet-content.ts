export const internetContent = {
	blockedServices: [
		{ name: "Google (Search, Maps, Gmail)", status: "blocked" as const },
		{ name: "YouTube", status: "blocked" as const },
		{ name: "WhatsApp", status: "blocked" as const },
		{ name: "Instagram", status: "blocked" as const },
		{ name: "Facebook", status: "blocked" as const },
		{ name: "Twitter / X", status: "blocked" as const },
		{ name: "Telegram", status: "blocked" as const },
		{ name: "TikTok (international)", status: "blocked" as const },
		{ name: "Spotify", status: "blocked" as const },
		{ name: "ChatGPT / Claude", status: "blocked" as const },
		{ name: "Wikipedia", status: "partial" as const },
		{ name: "Apple iCloud", status: "available" as const },
		{ name: "Microsoft (Outlook, Teams)", status: "available" as const },
		{ name: "LinkedIn", status: "available" as const },
		{ name: "Bing", status: "available" as const },
		{ name: "Apple Maps", status: "available" as const },
	],
	esimComparison: [
		["Airalo", "China coverage", "1 GB / 7 days from ~$5", "Good budget option"],
		["Holafly", "Unlimited data", "5 days from ~$19", "Best for heavy usage"],
		["Nomad", "China coverage", "1 GB / 7 days from ~$5", "Similar to Airalo"],
		["China Unicom eSIM", "Local carrier", "Varies", "Best speeds, no VPN bypass"],
	],
	recommendedApps: [
		{
			name: "Amap (高德地图)",
			category: "Navigation",
			description: "Best maps app in China — more accurate than Apple/Google Maps for local navigation",
		},
		{
			name: "Didi (滴滴出行)",
			category: "Ride-hailing",
			description: "China's Uber — supports English interface and international payment",
		},
		{
			name: "Alipay (支付宝)",
			category: "Payment",
			description: "Essential for mobile payments everywhere in China",
		},
		{
			name: "WeChat (微信)",
			category: "Communication",
			description: "China's everything app — messaging, payments, mini-programs",
		},
		{
			name: "Trip.com",
			category: "Travel",
			description: "Book trains, flights, and hotels — English-friendly interface",
		},
		{
			name: "Pleco",
			category: "Translation",
			description: "Best Chinese dictionary app with OCR camera translation",
		},
	],
	offlinePrep: [
		"Download offline maps in Amap or Apple Maps before arrival",
		"Save important addresses in Chinese characters on your phone",
		"Screenshot your hotel address and booking confirmation",
		"Download a translation app with offline language packs",
		"Save emergency contacts: police (110), ambulance (120), fire (119)",
		"Pre-download any entertainment for long train rides",
	],
	faq: [
		{
			question: "Do I need a VPN in China?",
			answer: "If you use a roaming eSIM or international SIM, your traffic routes through your home carrier — most blocked services will work without a VPN. If you use a local Chinese SIM, you'll need a VPN (install before arriving).",
		},
		{
			question: "Will my iPhone or Android phone work in China?",
			answer: "Yes. Both iPhones and Android phones work on Chinese cellular networks. Ensure your phone supports eSIM if you plan to use one, and check that your phone isn't carrier-locked.",
		},
		{
			question: "Can I use Google Maps in China?",
			answer: "Google Maps is blocked on local networks. Use Amap (高德地图) or Apple Maps instead. With a roaming eSIM, Google Maps may work but often has less accurate local data than Amap.",
		},
		{
			question: "How fast is the internet in China?",
			answer: "China has excellent 4G/5G coverage in cities. Speeds are generally fast for local services. International services may be slower due to routing through the Great Firewall.",
		},
		{
			question: "Should I get a local SIM or use roaming?",
			answer: "A roaming eSIM is recommended for most tourists. It keeps your blocked apps working and requires no passport registration. Local SIMs offer better speeds but block international services.",
		},
	],
};
