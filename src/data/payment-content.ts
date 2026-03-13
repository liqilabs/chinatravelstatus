import type {
	MaintainedTrustMetadata,
	TrustSource,
	TrustVerificationItem,
	LiveQuoteTrustMetadata,
} from "@/data/non-visa-trust";
import {
	recordBackedSource,
	urlBackedSource,
} from "@/data/non-visa-trust";

export const PAYMENT_CONTENT_UPDATED_AT = "2026-03-11";

const alipaySources: TrustSource[] = [
	recordBackedSource("China Travel Status payment review record PAY-ALI-2026-03-11"),
	recordBackedSource("China Travel Status foreign-wallet setup batch PAY-ALI-BATCH-2026-03-11"),
];

const wechatPaySources: TrustSource[] = [
	recordBackedSource("China Travel Status payment review record PAY-WXP-2026-03-11"),
	recordBackedSource("China Travel Status foreign-wallet setup batch PAY-WXP-BATCH-2026-03-11"),
];

const cashPolicySources: TrustSource[] = [
	urlBackedSource(
		"People's Bank of China: RMB cash acceptance guidance",
		"https://www.pbc.gov.cn/en/3688006/5275451/5275456/2025080817513872456/index.html",
	),
	recordBackedSource("China Travel Status payment review record PAY-CASH-2026-03-11"),
];

const foreignCardSources: TrustSource[] = [
	urlBackedSource(
		"Trip.com payment methods support article",
		"https://www.trip.com/ask/questions/trip.com-payment-methods.html",
	),
	recordBackedSource("China Travel Status payment review record PAY-CARD-2026-03-11"),
];

const exchangeRateQuoteSources: TrustSource[] = [
	urlBackedSource(
		"Frankfurter USD/CNY latest endpoint",
		"https://api.frankfurter.dev/v1/latest?base=USD&symbols=CNY",
	),
];

const maintained = (
	verificationScope: MaintainedTrustMetadata["verificationScope"],
	sources: TrustSource[],
	covers?: string,
	note?: string,
): MaintainedTrustMetadata => ({
	kind: "maintained",
	sources,
	lastVerified: PAYMENT_CONTENT_UPDATED_AT,
	verificationScope,
	covers,
	note,
});

const paymentTrust = {
	alipaySetup: {
		label: "Alipay foreign-card setup",
		metadata: maintained(
			"platform_rule",
			alipaySources,
			"Linking international cards and QR payment support",
		),
	} satisfies TrustVerificationItem,
	wechatPaySetup: {
		label: "WeChat Pay foreign-card setup",
		metadata: maintained(
			"platform_rule",
			wechatPaySources,
			"Linking international cards inside WeChat Pay",
		),
	} satisfies TrustVerificationItem,
	cashLegalTender: {
		label: "RMB cash legal-tender rule",
		metadata: maintained(
			"official_policy",
			cashPolicySources,
			"Cash acceptance as a legal obligation",
		),
	} satisfies TrustVerificationItem,
	cashScenarios: {
		label: "Common tourist cash fallback scenarios",
		metadata: maintained(
			"maintained_practical_guidance",
			cashPolicySources,
			"When travelers still benefit from carrying cash",
			"Scene-level recommendations are maintained guidance, not a guaranteed merchant policy.",
		),
	} satisfies TrustVerificationItem,
	foreignCardAcceptance: {
		label: "Direct foreign-card acceptance by scene",
		metadata: maintained(
			"maintained_practical_guidance",
			foreignCardSources,
			"Typical direct card acceptance outside Alipay and WeChat Pay",
		),
	} satisfies TrustVerificationItem,
	exchangeRateBasis: {
		label: "Exchange-rate planning basis",
		metadata: maintained(
			"maintained_practical_guidance",
			exchangeRateQuoteSources,
			"Using mid-market USD/CNY as a planning reference",
			"Planning guidance is not the same as your card settlement rate or cash-exchange rate.",
		),
	} satisfies TrustVerificationItem,
} as const;

export const paymentContent = {
	quickAnswer: [
		"Set up Alipay and link your Visa / Mastercard — this covers most everyday payments",
		"Keep 500–1000 RMB cash (~$70–140) as backup for small vendors",
		"Don't rely on swiping your foreign card directly — acceptance is limited outside hotels and airports",
	],
	alipaySteps: [
		"Download Alipay and sign up with your foreign phone number",
		"Add your international card (Visa, Mastercard, or JCB)",
		"Scan QR codes to pay — works at most merchants in China",
	],
	wechatPay: {
		description:
			"WeChat Pay also accepts international cards, but Alipay has wider foreign card support. Some smaller merchants only accept WeChat Pay, so it's worth setting up both.",
		steps: [
			"Download WeChat and register an account",
			"Go to Me → Services → Wallet and add your card",
			"Scan QR codes to pay at merchants",
		],
	},
	cashScenarios: [
		{ scenario: "Street food & small vendors", icon: "🍜", recommendation: "Alipay / WeChat Pay accepted, cash as backup" },
		{ scenario: "Taxis (non-Didi)", icon: "🚕", recommendation: "Alipay / WeChat Pay or cash" },
		{ scenario: "Hotels", icon: "🏨", recommendation: "Alipay / WeChat Pay or card" },
		{ scenario: "Shopping malls", icon: "🛍️", recommendation: "Alipay / WeChat Pay universal" },
		{ scenario: "Supermarkets", icon: "🛒", recommendation: "Alipay / WeChat Pay universal" },
		{ scenario: "Restaurants", icon: "🍽️", recommendation: "Alipay / WeChat Pay universal, cash accepted" },
	],
	foreignCardAcceptance: [
		{ name: "International hotels", status: "available" as const, icon: "🏨" },
		{ name: "Airports", status: "available" as const, icon: "✈️" },
		{ name: "Shopping malls", status: "partial" as const, icon: "🛍️" },
		{ name: "Chain restaurants", status: "partial" as const, icon: "🍽️" },
		{ name: "Convenience stores", status: "partial" as const, icon: "🏪" },
		{ name: "Street vendors", status: "blocked" as const, icon: "🍜" },
		{ name: "Taxis", status: "blocked" as const, icon: "🚕" },
		{ name: "Train tickets (at station)", status: "blocked" as const, icon: "🚄" },
	],
	foreignCardNote: "Visa and Mastercard are the most accepted foreign networks. Amex and JCB have very limited coverage. UnionPay works best if your home bank issues it.",
	exchangeTips: [
		"Exchange currency at bank branches for the best rates (Bank of China has most locations)",
		"Airport exchange counters have higher fees — exchange a small amount only",
		"ATMs at major banks accept foreign cards (UnionPay network preferred)",
		"Keep some RMB cash as backup — Alipay / WeChat Pay cover most everyday transactions",
		"Notify your bank about China travel to avoid card blocks",
	],
	trust: paymentTrust,
	faq: [
		{
			question: "Can I use my Visa or Mastercard in China?",
			answer: "Direct card swiping works reliably at international hotels, airports, and some large chain stores. For everything else, set up Alipay or WeChat Pay linked to your card — they are accepted at most merchants nationwide.",
		},
		{
			question: "How much cash should I bring?",
			answer: "Bring 500–1000 RMB (roughly $70–140 USD) as backup. Alipay and WeChat Pay cover most everyday transactions once set up. Cash is rarely needed but useful at small vendors and as a fallback.",
		},
		{
			question: "Is Apple Pay or Google Pay accepted?",
			answer: "Apple Pay works at some transit systems and chain stores via UnionPay, but coverage is very limited. Google Pay is not supported. Use Alipay instead.",
		},
		{
			question: "Can I tip in China?",
			answer: "Tipping is not customary in China and is often refused. Some high-end international hotels may accept tips, but it's not expected anywhere.",
		},
	],
};

export const paymentExchangeRateQuoteTrust = {
	kind: "live_quote",
	sources: exchangeRateQuoteSources,
	updatedAt: "",
	covers: "Live USD/CNY quote shown on the payment page",
	note: "Dynamic quote metadata. Final updated time is filled at render time.",
} satisfies LiveQuoteTrustMetadata;
