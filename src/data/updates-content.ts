import { HAINAN_ANNOUNCED, HAINAN_ANNOUNCEMENT, HAINAN_PATH } from "./hainan";
import { RAIL_TIMETABLE_REPORT_URL } from "./transport-content";

export type TravelUpdateCategory = "Visa" | "Payment" | "Internet" | "Transport";

export interface TravelUpdate {
	date: string;
	category: TravelUpdateCategory;
	title: string;
	description: string;
	sourceName: string;
	sourceUrl: string;
	relatedHref: string;
	relatedLabel: string;
}

function parseUtcDate(date: string): number {
	return Date.parse(`${date}T00:00:00Z`);
}

function compareUpdatesByDateDesc(a: TravelUpdate, b: TravelUpdate): number {
	return parseUtcDate(b.date) - parseUtcDate(a.date);
}

const rawTravelUpdates: TravelUpdate[] = [
	{
		date: HAINAN_ANNOUNCED,
		category: "Visa",
		title: "Hainan expanded its 30-day visa-free list to 81 countries.",
		description:
			"Since December 18, 2026, eligible ordinary-passport holders can enter through open Hainan ports for permitted short visits limited to Hainan. A separate Guangzhou Baiyun connection option starts February 1, 2027, with a 24-hour connection limit and activity limited to Guangzhou Municipality during the connection.",
		sourceName: "National Immigration Administration",
		sourceUrl: HAINAN_ANNOUNCEMENT,
		relatedHref: HAINAN_PATH,
		relatedLabel: "Hainan visa-free guide",
	},
	{
		date: "2026-12-10",
		category: "Transport",
		title: "China's nationwide rail timetable and high-speed train numbers change on December 28, 2026.",
		description:
			"At midnight China time on December 28, the first-quarter 2027 timetable introduces the second phase of train renumbering. High-speed passenger trains use G, T and K prefixes under the new scheme. Search for your actual travel date and compare stations and journey times; check existing bookings for any changes.",
		sourceName: "Suzhou Municipal Government (China government announcement)",
		sourceUrl: RAIL_TIMETABLE_REPORT_URL,
		relatedHref: "/transport",
		relatedLabel: "Transport guide",
	},
	{
		date: "2026-12-01",
		category: "Visa",
		title: "China extended its 30-day unilateral visa-free policy for 49 countries through December 31, 2028.",
		description:
			"The Ministry of Foreign Affairs extended ordinary-passport visa-free entry for tourism, business, family visits, exchanges, and transit through the end of 2028 across all 49 temporary-scheme countries.",
		sourceName: "Ministry of Foreign Affairs",
		sourceUrl:
			"https://www.mfa.gov.cn/eng/xw/fyrbt/lxjzh/202612/t20261201_12070867.html",
		relatedHref: "/visa",
		relatedLabel: "Visa guide",
	},
	{
		date: "2026-10-20",
		category: "Visa",
		title: "China recorded 192 million cross-border trips in Q3 2026, with foreign visa-free entries up 24.1%.",
		description:
			"Official National Immigration Administration figures showed continued growth in visa-free inbound arrivals during peak summer and autumn travel periods.",
		sourceName: "National Immigration Administration",
		sourceUrl:
			"https://en.nia.gov.cn/n147413/c240653/content.html",
		relatedHref: "/visa",
		relatedLabel: "Visa guide",
	},
	{
		date: "2026-09-21",
		category: "Visa",
		title: "China rolled out nationwide online accommodation registration for foreign visitors staying outside hotels.",
		description:
			"Foreign travelers staying in private residences or non-hotel lodgings can now complete the mandatory 24-hour accommodation registration online nationwide via NIA channels instead of visiting a police station in person.",
		sourceName: "National Immigration Administration",
		sourceUrl:
			"https://en.nia.gov.cn/n147418/n147468/c237295/content.html",
		relatedHref: "/hotels",
		relatedLabel: "Hotels guide",
	},
	{
		date: "2026-08-20",
		category: "Visa",
		title: "China expanded its 240-hour visa-free transit policy to 57 countries.",
		description:
			"Kyrgyzstan and Vietnam were added to the 240-hour transit visa-free scheme, which continues to cover 65 designated exit-entry ports across 24 provincial-level regions.",
		sourceName: "National Immigration Administration",
		sourceUrl:
			"https://en.nia.gov.cn/n147418/n147468/c217849/content.html",
		relatedHref: "/visa",
		relatedLabel: "Visa guide",
	},
	{
		date: "2026-03-07",
		category: "Transport",
		title: "China reported record domestic travel during the 2026 Spring Festival holiday.",
		description:
			"Officials said the nine-day holiday set new records for trips and tourism spending, which matters for crowding and transport demand planning.",
		sourceName: "The State Council / Xinhua",
		sourceUrl:
			"https://english.www.gov.cn/archive/statistics/202603/07/content_WS69abcce2c6d00ca5f9a09b37.html",
		relatedHref: "/transport",
		relatedLabel: "Transport guide",
	},
	{
		date: "2026-03-07",
		category: "Visa",
		title: "China said 2025 inbound visits topped 150 million, with spending above USD 130 billion.",
		description:
			"Inbound travel continued to accelerate, reinforcing the importance of visa-free and traveler-convenience policies for 2026 planning.",
		sourceName: "The State Council / Xinhua",
		sourceUrl:
			"https://english.www.gov.cn/news/202603/07/content_WS69aba1f9c6d00ca5f9a09b0f.html",
		relatedHref: "/visa",
		relatedLabel: "Visa guide",
	},
	{
		date: "2026-02-28",
		category: "Visa",
		title: "Visa-free entries rose 49.5% in 2025, according to official statistics.",
		description:
			"The State Council reported 30.08 million inbound visits under visa-free arrangements in 2025, showing how central these policies have become for foreign travel to China.",
		sourceName: "The State Council / Xinhua",
		sourceUrl:
			"https://english.www.gov.cn/archive/statistics/202602/28/content_WS69a28310c6d00ca5f9a09646.html",
		relatedHref: "/visa",
		relatedLabel: "Visa guide",
	},
	{
		date: "2026-02-25",
		category: "Transport",
		title: "Civil aviation handled 22.05 million passenger trips during the 2026 Spring Festival holiday.",
		description:
			"Official air traffic data suggests stronger holiday demand and possible pressure on airport transfers, domestic flights, and peak-period fares.",
		sourceName: "The State Council / Xinhua",
		sourceUrl:
			"https://english.www.gov.cn/archive/statistics/202602/25/content_WS699e6164c6d00ca5f9a0946c.html",
		relatedHref: "/flights",
		relatedLabel: "Flights guide",
	},
	{
		date: "2026-02-15",
		category: "Visa",
		title: "Canada and the United Kingdom were added to China's unilateral visa-free program.",
		description:
			"The foreign ministry said ordinary passport holders from both countries could enter visa-free for up to 30 days starting February 17, 2026.",
		sourceName: "Ministry of Foreign Affairs",
		sourceUrl:
			"https://www.mfa.gov.cn/eng/xw/fyrbt/fyrbt/202602/t20260215_11860467.html",
		relatedHref: "/visa",
		relatedLabel: "Visa guide",
	},
	{
		date: "2026-02-05",
		category: "Payment",
		title: "Authorities issued new guidance to improve digital services and payment access for overseas visitors.",
		description:
			"The policy package called for better foreign-language digital services, stronger payment support, and more convenient tourism-facing online tools.",
		sourceName: "The State Council / Xinhua",
		sourceUrl:
			"https://english.www.gov.cn/news/202602/05/content_WS69849d8ac6d00ca5f9a08eff.html",
		relatedHref: "/payment",
		relatedLabel: "Payment guide",
	},
];

export const travelUpdates = [...rawTravelUpdates].sort(compareUpdatesByDateDesc);

export function getLatestUpdateDate(): string | undefined {
	return travelUpdates[0]?.date;
}

export function getRecentUpdates(
	days: number,
	referenceDate: Date = new Date(),
): TravelUpdate[] {
	const cutoffUtc =
		Date.UTC(
			referenceDate.getUTCFullYear(),
			referenceDate.getUTCMonth(),
			referenceDate.getUTCDate(),
		) -
		days * 86_400_000;

	return travelUpdates.filter((item) => parseUtcDate(item.date) >= cutoffUtc);
}

export const updatesFaq = [
	{
		question: "How often is the updates feed refreshed?",
		answer:
			"The feed is manually curated whenever visa rules, traveler-facing payment guidance, internet access guidance, or transport conditions materially change. It is meant to surface practical changes, not every news headline.",
	},
	{
		question: "Are these updates official announcements?",
		answer:
			"Where possible, entries link to official Chinese government, ministry, or agency sources. Some archive items may summarize official statistics or government-backed reporting that affects travel planning.",
	},
	{
		question: "Why do some update entries link to guides on this site?",
		answer:
			"The archive is meant to help you act on a change quickly. Each entry points you to the most relevant guide so you can see the practical impact without searching the site manually.",
	},
];
