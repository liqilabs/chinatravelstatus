import type { Metadata } from "next";
import { paymentContent } from "@/data/payment-content";
import { DetailPageLayout } from "@/components/DetailPageLayout";
import { SectionCard } from "@/components/content/SectionCard";
import { IntroCallout } from "@/components/content/IntroCallout";
import { StepList } from "@/components/content/StepList";
import { StatusGrid } from "@/components/content/StatusGrid";
import { TrustMetadata } from "@/components/content/TrustMetadata";
import { FaqSection } from "@/components/visa/FaqSection";
import { faqPageJsonLd } from "@/lib/jsonld";
import { BrandLogo } from "@/components/BrandLogo";
import {
	formatExchangeRateCheckedAt,
	formatUsdCnyRate,
	getUsdCnyExchangeRate,
} from "@/data/exchange-rate";
import { paymentExchangeRateQuoteTrust } from "@/data/payment-content";
import {
	recordBackedSource,
	urlBackedSource,
} from "@/data/non-visa-trust";

export const metadata: Metadata = {
	title: "Payment in China — Alipay, WeChat Pay & Cash Guide | China Travel Status",
	description:
		"How to pay in China as a foreign tourist. Set up Alipay and WeChat Pay, use cash, and understand card acceptance.",
	alternates: {
		canonical: "/payment",
	},
};

export default async function PaymentPage() {
	const exchangeRate = await getUsdCnyExchangeRate();
	const exchangeRateMeta = exchangeRate.isFallback
		? `Live lookup unavailable. Showing bundled USD/CNY reference dated ${exchangeRate.rateDate}.`
		: `Rate date ${exchangeRate.rateDate}. Checked ${formatExchangeRateCheckedAt(exchangeRate.checkedAt)} via ${exchangeRate.provider}.`;
	const exchangeRateTrust = {
		...paymentExchangeRateQuoteTrust,
		sources: exchangeRate.sourceUrl
			? [urlBackedSource(`${exchangeRate.provider} USD/CNY endpoint`, exchangeRate.sourceUrl)]
			: [
					recordBackedSource(
						"China Travel Status exchange-rate fallback snapshot CTS-EXR-FALLBACK-2026-02-24",
					),
				],
		updatedAt: formatExchangeRateCheckedAt(exchangeRate.checkedAt),
		note: exchangeRate.isFallback
			? "Live lookup unavailable. Showing the bundled fallback reference until the next successful refresh."
			: paymentExchangeRateQuoteTrust.note,
	} as const;

	return (
		<DetailPageLayout>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: faqPageJsonLd(paymentContent.faq) }}
			/>
			<h1 className="type-h1 text-text-primary">
				Payment in China: A Foreign Tourist&apos;s Guide
			</h1>

			<IntroCallout title="Quick answer" items={paymentContent.quickAnswer} />

			<SectionCard title="Setting Up Alipay">
				<div className="flex items-center gap-2 mb-4">
					<BrandLogo domain="alipay.com" name="Alipay" size={24} />
					<span className="type-body font-medium text-text-primary">Alipay (支付宝)</span>
				</div>
				<StepList steps={paymentContent.alipaySteps} />
				<TrustMetadata
					metadata={paymentContent.trust.alipaySetup.metadata}
					claimLabel={paymentContent.trust.alipaySetup.label}
				/>
			</SectionCard>

			<SectionCard title="Setting Up WeChat Pay">
				<div className="flex items-center gap-2 mb-4">
					<BrandLogo domain="wechat.com" name="WeChat Pay" size={24} />
					<span className="type-body font-medium text-text-primary">WeChat Pay (微信支付)</span>
				</div>
				<p className="mb-4 type-body text-text-secondary">
					{paymentContent.wechatPay.description}
				</p>
				<StepList steps={paymentContent.wechatPay.steps} />
				<TrustMetadata
					metadata={paymentContent.trust.wechatPaySetup.metadata}
					claimLabel={paymentContent.trust.wechatPaySetup.label}
				/>
			</SectionCard>

			<SectionCard title="When You Need Cash">
				<div className="space-y-2">
					{paymentContent.cashScenarios.map((s) => (
						<div
							key={s.scenario}
							className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 rounded-lg border border-border bg-bg-card px-3 py-2"
						>
							<div className="flex items-center gap-2">
								<span className="text-lg shrink-0">{s.icon}</span>
								<span className="type-body text-text-primary">{s.scenario}</span>
							</div>
							<span className="sm:ml-auto shrink-0 pl-7 type-caption text-text-secondary sm:pl-0">
								{s.recommendation}
							</span>
						</div>
					))}
				</div>
				<div className="mt-4 space-y-3">
					<TrustMetadata
						metadata={paymentContent.trust.cashLegalTender.metadata}
						claimLabel={paymentContent.trust.cashLegalTender.label}
						title={null}
					/>
					<TrustMetadata
						metadata={paymentContent.trust.cashScenarios.metadata}
						claimLabel={paymentContent.trust.cashScenarios.label}
						title={null}
					/>
				</div>
			</SectionCard>

			<SectionCard title="Direct Foreign Card Acceptance">
				<p className="mb-3 type-body text-text-secondary">
					Swiping your physical Visa / Mastercard directly — not via Alipay or WeChat Pay.
				</p>
				<StatusGrid items={paymentContent.foreignCardAcceptance} />
				<p className="mt-3 type-caption text-text-secondary">
					{paymentContent.foreignCardNote}
				</p>
				<TrustMetadata
					metadata={paymentContent.trust.foreignCardAcceptance.metadata}
					claimLabel={paymentContent.trust.foreignCardAcceptance.label}
				/>
			</SectionCard>

			<SectionCard title="Exchange Rate Tips">
				<div className="rounded-xl border border-border bg-bg-card p-4">
					<div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
						<div>
							<p className="type-caption font-medium text-text-secondary">
								Indicative mid-market rate
							</p>
							<p className="mt-1 text-2xl font-semibold text-text-primary sm:text-3xl">
								1 USD = {formatUsdCnyRate(exchangeRate.rate)} CNY
							</p>
						</div>
						<span className="type-badge inline-flex w-fit rounded-full bg-primary-50 px-3 py-1 text-primary-700">
							{exchangeRate.baseCurrency} → {exchangeRate.targetCurrency}
						</span>
					</div>
					<p className="mt-3 type-body text-text-secondary">
						Use this as a planning reference for cash backup and card top-ups, not as a guaranteed settlement rate.
					</p>
					<p className="mt-2 type-caption text-text-secondary">{exchangeRateMeta}</p>
				</div>
				<TrustMetadata
					metadata={exchangeRateTrust}
					claimLabel="Live exchange-rate quote"
					variant="boxed"
				/>

				<ul className="mt-4 space-y-2">
					{paymentContent.exchangeTips.map((tip) => (
						<li key={tip} className="type-body flex gap-2 text-text-primary">
							<span className="text-text-secondary shrink-0">•</span>
							{tip}
						</li>
					))}
				</ul>
				<TrustMetadata
					metadata={paymentContent.trust.exchangeRateBasis.metadata}
					claimLabel={paymentContent.trust.exchangeRateBasis.label}
				/>
			</SectionCard>

			<FaqSection faq={paymentContent.faq} />
		</DetailPageLayout>
	);
}
