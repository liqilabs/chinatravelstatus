import type { Metadata } from "next";
import { DetailPageLayout } from "@/components/DetailPageLayout";
import { IntroCallout } from "@/components/content/IntroCallout";
import { SectionCard } from "@/components/content/SectionCard";
import {
	HAINAN_ANNOUNCEMENT,
	HAINAN_COUNTRIES,
	HAINAN_COUNTRY_COUNT,
	HAINAN_ENGLISH_LIST,
	HAINAN_EXPANSION_DATE,
	HAINAN_GUANGZHOU_DATE,
	HAINAN_GUANGZHOU_MAX_HOURS,
	HAINAN_MAX_DAYS,
	HAINAN_PATH,
} from "@/data/hainan";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
	title: "Hainan 30-Day Visa-Free Entry: Eligible Countries & Routes | China Travel Status",
	description: "Check the 81 nationalities eligible for Hainan-only visa-free stays of up to 30 days and the Guangzhou Baiyun connection available from February 1, 2027.",
	alternates: { canonical: HAINAN_PATH },
};

export default function HainanVisaPage() {
	return (
		<DetailPageLayout backHref="/visa" backLabel="← Back to visa guides">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: breadcrumbJsonLd([
						{ name: "Home", path: "/" },
						{ name: "Visa guides", path: "/visa" },
						{ name: "Hainan visa-free entry", path: HAINAN_PATH },
					]),
				}}
			/>
			<h1 className="type-h1 text-text-primary">Hainan 30-Day Visa-Free Entry</h1>
			<IntroCallout
				title="Quick verdict"
				items={[
					`Ordinary-passport holders from ${HAINAN_COUNTRY_COUNT} listed countries can stay in Hainan for up to ${HAINAN_MAX_DAYS} days for eligible short visits.`,
					"This is a regional waiver, not nationwide visa-free entry or the 240-hour visa-free transit scheme.",
				]}
			/>

			<SectionCard title="Enter directly through Hainan">
				<p className="type-body text-text-secondary">
					The expanded list applies from <time dateTime={HAINAN_EXPANSION_DATE}>December 18, 2026</time>.
					Enter through a Hainan port open to international entry and stay within Hainan Province.
					Eligible purposes include tourism, business, visits, family visits, exhibitions, medical care, and sporting events.
					Arrange the appropriate visa in advance for work, study, news reporting, or other purposes requiring prior approval.
				</p>
			</SectionCard>

			<SectionCard title="Connect via Guangzhou Baiyun (CAN)">
				<p className="type-body text-text-secondary">
					From <time dateTime={HAINAN_GUANGZHOU_DATE}>February 1, 2027</time>, eligible travelers can clear entry
					at Guangzhou Baiyun International Airport and take a domestic flight to Hainan within {HAINAN_GUANGZHOU_MAX_HOURS} hours.
					Leave China directly from an open Hainan port, or connect through Guangzhou Baiyun and leave within {HAINAN_GUANGZHOU_MAX_HOURS} hours.
					During either connection, stay within Guangzhou Municipality.
				</p>
				<p className="mt-3 type-body text-text-secondary">
					Before that date, Guangzhou Baiyun is not an entry route under this waiver.
					This provision does not cover other mainland airports or a connection longer than {HAINAN_GUANGZHOU_MAX_HOURS} hours.
					Confirm your exact itinerary with your carrier and immigration authorities before booking.
				</p>
			</SectionCard>

			<SectionCard title={`Eligible ordinary passports (${HAINAN_COUNTRY_COUNT})`}>
				<dl className="space-y-4 type-body">
					{HAINAN_COUNTRIES.map(({ region, countries }) => (
						<div key={region}>
							<dt className="font-medium text-text-primary">{region} ({countries.length})</dt>
							<dd className="mt-1 text-text-secondary">{countries.join(", ")}</dd>
						</div>
					))}
				</dl>
			</SectionCard>

			<SectionCard title="Official sources">
				<ul className="space-y-2 type-body">
					<li><a href={HAINAN_ANNOUNCEMENT} className="text-primary-600 hover:underline">National Immigration Administration: Announcement No. 9 (Chinese)</a></li>
					<li><a href={HAINAN_ENGLISH_LIST} className="text-primary-600 hover:underline">National Immigration Administration: Eligible country list (English)</a></li>
				</ul>
			</SectionCard>
		</DetailPageLayout>
	);
}
