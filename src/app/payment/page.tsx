import type { Metadata } from "next";
import { paymentContent } from "@/data/payment-content";
import { DetailPageLayout } from "@/components/DetailPageLayout";
import { SectionCard } from "@/components/content/SectionCard";
import { StepList } from "@/components/content/StepList";
import { StatusGrid } from "@/components/content/StatusGrid";
import { FaqSection } from "@/components/visa/FaqSection";
import { faqPageJsonLd } from "@/lib/jsonld";
import { BrandLogo } from "@/components/BrandLogo";

export const metadata: Metadata = {
	title: "Payment in China — Alipay, WeChat Pay & Cash Guide | China Travel Status",
	description:
		"How to pay in China as a foreign tourist. Set up Alipay and WeChat Pay, use cash, and understand card acceptance.",
};

export default function PaymentPage() {
	return (
		<DetailPageLayout>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: faqPageJsonLd(paymentContent.faq) }}
			/>
			<h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
				Payment in China: A Foreign Tourist&apos;s Guide
			</h1>

			<SectionCard title="Setting Up Alipay">
				<div className="flex items-center gap-2 mb-4">
					<BrandLogo domain="alipay.com" name="Alipay" size={24} />
					<span className="text-sm font-medium text-text-primary">Alipay (支付宝)</span>
				</div>
				<StepList steps={paymentContent.alipaySteps} />
			</SectionCard>

			<SectionCard title="Setting Up WeChat Pay">
				<div className="flex items-center gap-2 mb-4">
					<BrandLogo domain="wechat.com" name="WeChat Pay" size={24} />
					<span className="text-sm font-medium text-text-primary">WeChat Pay (微信支付)</span>
				</div>
				<p className="text-sm text-text-secondary mb-4">
					{paymentContent.wechatPay.description}
				</p>
				<StepList steps={paymentContent.wechatPay.steps} />
			</SectionCard>

			<SectionCard title="When You Need Cash">
				<div className="space-y-2">
					{paymentContent.cashScenarios.map((s) => (
						<div
							key={s.scenario}
							className="flex flex-col sm:flex-row sm:items-center sm:justify-between rounded-lg border border-border bg-bg-card px-3 py-2 gap-1"
						>
							<span className="text-sm text-text-primary">{s.scenario}</span>
							<span className="text-xs text-text-secondary">
								{s.recommendation}
							</span>
						</div>
					))}
				</div>
			</SectionCard>

			<SectionCard title="Foreign Card Acceptance">
				<StatusGrid items={paymentContent.foreignCardAcceptance} />
			</SectionCard>

			<SectionCard title="Exchange Rate Tips">
				<ul className="space-y-2">
					{paymentContent.exchangeTips.map((tip) => (
						<li key={tip} className="flex gap-2 text-sm text-text-primary">
							<span className="text-text-secondary shrink-0">•</span>
							{tip}
						</li>
					))}
				</ul>
			</SectionCard>

			<FaqSection faq={paymentContent.faq} />
		</DetailPageLayout>
	);
}
