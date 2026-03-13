import type {
	MaintainedTrustMetadata,
	TrustSource,
	TrustVerificationItem,
} from "@/data/non-visa-trust";
import {
	recordBackedSource,
	urlBackedSource,
} from "@/data/non-visa-trust";

export const INTERNET_CONTENT_UPDATED_AT = "2026-03-11";

const networkSources: TrustSource[] = [
	recordBackedSource("China Travel Status internet review record NET-BLOCK-2026-03-11"),
	recordBackedSource("China Travel Status local-network availability check batch NET-BLOCK-BATCH-2026-03-11"),
];

const esimSources: TrustSource[] = [
	urlBackedSource("Airalo China eSIM plans", "https://www.airalo.com/china-esim"),
	urlBackedSource("Holafly China eSIM plans", "https://www.holafly.com/esim-china"),
	urlBackedSource("Nomad China eSIM plans", "https://www.getnomad.app/esim/china"),
];

const appSources: TrustSource[] = [
	recordBackedSource("China Travel Status app review record NET-APPS-2026-03-11"),
	recordBackedSource("China Travel Status app availability batch NET-APPS-BATCH-2026-03-11"),
];

const maintained = (
	verificationScope: MaintainedTrustMetadata["verificationScope"],
	sources: TrustSource[],
	covers?: string,
	note?: string,
): MaintainedTrustMetadata => ({
	kind: "maintained",
	sources,
	lastVerified: INTERNET_CONTENT_UPDATED_AT,
	verificationScope,
	covers,
	note,
});

const internetTrust = {
	blockedServices: {
		label: "Blocked and partially available services on local mainland networks",
		metadata: maintained(
			"maintained_practical_guidance",
			networkSources,
			"Observed service reachability on local mainland networks",
			"Service availability can change without notice and may vary by network and location.",
		),
	} satisfies TrustVerificationItem,
	esimRoaming: {
		label: "Roaming eSIM practical outcome",
		metadata: maintained(
			"maintained_practical_guidance",
			esimSources,
			"Why roaming eSIMs usually keep common foreign apps working",
		),
	} satisfies TrustVerificationItem,
	esimComparison: {
		label: "eSIM comparison table",
		metadata: maintained(
			"platform_rule",
			esimSources,
			"Published plan sizes, durations, and prices from the listed providers",
		),
	} satisfies TrustVerificationItem,
	topRecommendation: {
		label: "Recommended starting eSIM option",
		metadata: maintained(
			"maintained_practical_guidance",
			esimSources,
			"Best starting point for typical short tourist trips",
			"This is a maintained recommendation based on current entry-level plan value, not a provider guarantee.",
		),
	} satisfies TrustVerificationItem,
	recommendedApps: {
		label: "Recommended apps for foreign visitors",
		metadata: maintained(
			"maintained_practical_guidance",
			appSources,
			"Commonly useful apps for navigation, ride-hailing, payments, and travel booking",
		),
	} satisfies TrustVerificationItem,
} as const;

export const internetContent = {
	quickAnswer: [
		"Use a travel eSIM (not a local Chinese SIM) — your traffic bypasses China's firewall, so most blocked apps like Google and WhatsApp usually work",
		"Buy your eSIM before arriving; install the profile in advance, but activate it when you land in China",
		"Download Amap (高德地图) for local navigation — more accurate than Google Maps in China",
		"Set up Alipay and WeChat before your trip for payments and communication",
	],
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
		{ name: "LinkedIn", status: "partial" as const, domain: "linkedin.com" },
		{ name: "Apple iCloud", status: "available" as const, domain: "apple.com" },
		{ name: "Apple Maps", status: "available" as const, domain: "apple.com" },
		{ name: "Apple Music", status: "available" as const, domain: "apple.com" },
		{ name: "Bing", status: "partial" as const, domain: "bing.com" },
	],
	whyEsim: [
		"A roaming eSIM routes your internet traffic through your home carrier's network abroad, not through China's domestic network",
		"China's firewall only filters traffic on domestic networks — roaming traffic passes through international gateways unfiltered",
		"This means most blocked services like Google, WhatsApp, and Instagram usually work on a roaming eSIM",
		"No extra software or configuration needed — just activate the eSIM and connect",
	],
	esimSetupSteps: [
		"Check your phone supports eSIM (most iPhones since XS, recent Samsung/Pixel/etc.)",
		"Purchase a travel eSIM for China from Airalo, Holafly, or Nomad before your trip — avoid local mainland SIMs if you need Google/WhatsApp",
		"You'll receive a QR code — scan it in Settings → Cellular → Add eSIM to install the profile",
		"Label the new line (e.g. 'China Travel') so you can identify it easily",
		"Activate the eSIM when you land in China — toggle it on and set it as your data line (some plans start counting from activation, so don't activate early)",
		"Most travel eSIMs are data-only — you can't receive calls or SMS on them. Keep your home SIM active for that, and note that roaming charges may apply on your home line",
	],
	esimComparison: [
		{ cells: ["Airalo", "1 GB", "7 days", "from $5"], domain: "airalo.com", url: "https://www.airalo.com/china-esim" },
		{ cells: ["Holafly", "Unlimited", "5 days", "from ~$19"], domain: "holafly.com", url: "https://www.holafly.com/esim-china" },
		{ cells: ["Nomad", "1 GB", "7 days", "from $4"], domain: "getnomad.app", url: "https://www.getnomad.app/esim/china" },
	],
	esimLastVerified: "2026-03",
	topRecommendation: {
		title: "Best starting point",
		description:
			"Airalo's small China plan is the simplest starting option for most short trips if you want a low-cost roaming eSIM before arrival.",
	},
	recommendedApps: [
		{
			name: "Amap (高德地图)",
			category: "Navigation",
			domain: "amap.com",
			logoType: "logo" as const,
			description: "Popular maps app in China — more accurate local data than Apple/Google Maps",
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
			description: "Widely used for mobile payments across China",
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
		"Save important addresses in Chinese characters on your phone",
		"Screenshot your hotel address and booking confirmation",
		"Download a translation app with offline language packs",
		"Save emergency contacts: police (110), ambulance (120), fire (119)",
	],
	trust: internetTrust,
	faq: [
		{
			question: "Do I need a VPN in China?",
			answer: "With a roaming eSIM, most tourists don't need one — your traffic routes through your home carrier, so most blocked services like Google and WhatsApp usually work. A travel eSIM is the simplest solution for most visitors.",
		},
		{
			question: "Will my iPhone or Android phone work in China?",
			answer: "Yes. Both iPhones and Android phones work on Chinese cellular networks. Ensure your phone supports eSIM if you plan to use one, and check that your phone isn't carrier-locked.",
		},
		{
			question: "Can I use Google Maps in China?",
			answer: "Google Maps is blocked on local Chinese networks, but usually works with a roaming eSIM. That said, Amap (高德地图) has more accurate local data for China — it's a better choice for navigation, transit directions, and finding nearby places.",
		},
		{
			question: "How fast is the internet in China?",
			answer: "China has excellent 4G/5G coverage in cities. Speeds are generally fast for local services. International services may be slower due to routing through the Great Firewall.",
		},
		{
			question: "Should I get a local SIM or use roaming?",
			answer: "A travel eSIM (roaming) is the recommended option for tourists. It keeps most blocked apps working (Google, WhatsApp, etc.), requires no passport registration, and can be set up before you arrive. Local mainland SIMs are cheaper for data but block international services.",
		},
	],
};
