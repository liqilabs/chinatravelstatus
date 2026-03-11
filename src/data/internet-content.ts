export const internetContent = {
	blockedServices: [
		{ name: "Google", status: "blocked" as const, domain: "google.com" },
		{ name: "YouTube", status: "blocked" as const, domain: "youtube.com" },
		{ name: "WhatsApp", status: "blocked" as const, domain: "whatsapp.com" },
		{ name: "Instagram", status: "blocked" as const, domain: "instagram.com" },
		{ name: "Facebook", status: "blocked" as const, domain: "facebook.com" },
		{ name: "Twitter / X", status: "blocked" as const, domain: "x.com" },
		{ name: "Telegram", status: "blocked" as const, domain: "telegram.org" },
		{ name: "TikTok", status: "blocked" as const, domain: "tiktok.com" },
		{ name: "Spotify", status: "blocked" as const, domain: "spotify.com" },
		{ name: "ChatGPT", status: "blocked" as const, domain: "openai.com" },
		{ name: "Claude", status: "blocked" as const, domain: "anthropic.com" },
		{ name: "Apple iCloud", status: "available" as const, domain: "apple.com" },
		{ name: "Microsoft", status: "available" as const, domain: "microsoft.com" },
		{ name: "LinkedIn", status: "available" as const, domain: "linkedin.com" },
		{ name: "Bing", status: "available" as const, domain: "bing.com" },
		{ name: "Apple Maps", status: "available" as const, domain: "apple.com" },
	],
	esimComparison: [
		{ cells: ["Airalo", "China coverage", "1 GB / 7 days from ~$5", "Good budget option"], domain: "airalo.com" },
		{ cells: ["Holafly", "Unlimited data", "5 days from ~$19", "Best for heavy usage"], domain: "holafly.com" },
		{ cells: ["Nomad", "China coverage", "1 GB / 7 days from ~$5", "Similar to Airalo"], domain: "getnomad.app" },
	],
	recommendedApps: [
		{
			name: "Amap (高德地图)",
			category: "Navigation",
			domain: "amap.com",
			logoType: "logo" as const,
			description: "Best maps app in China — more accurate than Apple/Google Maps for local navigation",
		},
		{
			name: "Didi (滴滴出行)",
			category: "Ride-hailing",
			domain: "didiglobal.com",
			description: "China's Uber — supports English interface and international payment",
		},
		{
			name: "Alipay (支付宝)",
			category: "Payment",
			domain: "alipay.com",
			description: "Essential for mobile payments everywhere in China",
		},
		{
			name: "WeChat (微信)",
			category: "Communication",
			domain: "wechat.com",
			description: "China's everything app — messaging, payments, mini-programs",
		},
		{
			name: "Trip.com",
			category: "Travel",
			domain: "trip.com",
			description: "Book trains, flights, and hotels — English-friendly interface",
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
