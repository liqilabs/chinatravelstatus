export const paymentContent = {
	alipaySteps: [
		"Download the Alipay app from your app store",
		"Sign up with your foreign phone number",
		"Add your international credit or debit card (Visa, Mastercard, or JCB)",
		'Activate the "Tour Pass" feature for foreigners',
		"You can now scan QR codes to pay at most merchants in China",
		"Top up balance if needed — some merchants only accept Alipay balance",
	],
	wechatPay: {
		description:
			"WeChat Pay also accepts international cards, but Alipay has wider foreign card support. Download WeChat, link your card under the Wallet section. Some smaller merchants only accept WeChat Pay.",
		steps: [
			"Download WeChat and register an account",
			"Go to Me → Services → Wallet",
			"Add your international card",
			"Use the QR code scanner to pay at merchants",
		],
	},
	cashScenarios: [
		{ scenario: "Street food & small vendors", recommendation: "Cash often preferred" },
		{ scenario: "Taxis (non-Didi)", recommendation: "Cash needed" },
		{ scenario: "Hotels", recommendation: "Card or mobile pay accepted" },
		{ scenario: "Shopping malls", recommendation: "Mobile pay universal" },
		{ scenario: "Supermarkets", recommendation: "Mobile pay or cash" },
		{ scenario: "Restaurants", recommendation: "Mobile pay preferred, cash accepted" },
	],
	foreignCardAcceptance: [
		{ name: "International hotels", status: "available" as const },
		{ name: "Airport shops", status: "available" as const },
		{ name: "Shopping malls", status: "partial" as const },
		{ name: "Restaurants", status: "partial" as const },
		{ name: "Convenience stores", status: "blocked" as const },
		{ name: "Street vendors", status: "blocked" as const },
		{ name: "Taxis", status: "blocked" as const },
		{ name: "Online services", status: "blocked" as const },
		{ name: "Train tickets", status: "partial" as const },
	],
	exchangeTips: [
		"Exchange currency at bank branches for the best rates (Bank of China has most locations)",
		"Airport exchange counters have higher fees — exchange a small amount only",
		"ATMs at major banks accept foreign cards (UnionPay network preferred)",
		"Keep some RMB cash as backup — mobile payment is dominant but not 100%",
		"Notify your bank about China travel to avoid card blocks",
	],
	faq: [
		{
			question: "Can I use my Visa or Mastercard in China?",
			answer: "Physical card acceptance is limited to international hotels, airports, and some upscale restaurants. For everyday purchases, use Alipay or WeChat Pay linked to your card.",
		},
		{
			question: "How much cash should I bring?",
			answer: "Bring 500–1000 RMB (roughly $70–140 USD) as backup. Mobile payment covers 95%+ of transactions. Cash is handy for small street vendors and taxis.",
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
