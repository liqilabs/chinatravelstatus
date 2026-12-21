export const HAINAN_PATH = "/visa/hainan";
export const HAINAN_ANNOUNCED = "2026-12-17";
export const HAINAN_EXPANSION_DATE = "2026-12-18";
export const HAINAN_GUANGZHOU_DATE = "2027-02-01";
export const HAINAN_MAX_DAYS = 30;
export const HAINAN_GUANGZHOU_MAX_HOURS = 24;
export const HAINAN_ANNOUNCEMENT = "https://www.nia.gov.cn/n741440/n741542/c1832135/content.html";
export const HAINAN_ENGLISH_LIST = "https://en.nia.gov.cn/n147418/n147468/c243794/content.html";

export const HAINAN_COUNTRIES = [
	{
		region: "Europe",
		countries: ["Austria", "Belgium", "Czech Republic", "Denmark", "Estonia", "Finland", "France", "Germany", "Greece", "Hungary", "Iceland", "Italy", "Latvia", "Lithuania", "Luxembourg", "Malta", "Netherlands", "Poland", "Portugal", "Slovakia", "Slovenia", "Spain", "Sweden", "Switzerland", "Monaco", "Russia", "United Kingdom", "Ireland", "Cyprus", "Bulgaria", "Romania", "Ukraine", "Serbia", "Croatia", "Bosnia and Herzegovina", "Montenegro", "North Macedonia", "Albania", "Belarus", "Norway", "Moldova"],
	},
	{
		region: "Asia",
		countries: ["South Korea", "Japan", "Singapore", "Malaysia", "Thailand", "Kazakhstan", "Philippines", "Indonesia", "Brunei", "United Arab Emirates", "Qatar", "Vietnam", "Kyrgyzstan", "Laos", "Timor-Leste", "Nepal", "Jordan"],
	},
	{
		region: "Americas",
		countries: ["United States", "Canada", "Mexico", "Brazil", "Argentina", "Chile", "Trinidad and Tobago", "Nicaragua", "Bolivia", "Guyana", "Jamaica"],
	},
	{
		region: "Oceania",
		countries: ["Australia", "New Zealand", "Papua New Guinea", "Cook Islands", "Federated States of Micronesia", "Vanuatu", "Niue", "Nauru", "Kiribati"],
	},
	{
		region: "Africa",
		countries: ["Tunisia", "Tanzania", "Zambia"],
	},
] as const;

export const HAINAN_COUNTRY_COUNT = HAINAN_COUNTRIES.reduce(
	(total, group) => total + group.countries.length,
	0,
);

// These two country guides get a scoped editorial callout, not a new verdict rule.
export function hasHainanGuideCallout(code: string): boolean {
	return code === "US" || code === "MX";
}
