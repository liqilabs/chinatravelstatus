import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { organizationJsonLd, webSiteJsonLd } from "@/lib/jsonld";
import { SITE_DESCRIPTION, SITE_METADATA_BASE } from "@/lib/seo";
import "./globals.css";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	metadataBase: SITE_METADATA_BASE,
	title: "China Travel Status — Can You Visit China?",
	description: `${SITE_DESCRIPTION} Visa, payment, internet, transport, and practical guidance.`,
	alternates: {
		canonical: "/",
	},
	icons: {
		icon: "/favicon.png",
		apple: "/favicon.png",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
	}>) {
	return (
		<html lang="en">
			<head>
				{GA_MEASUREMENT_ID ? (
					<>
						<Script
							src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`}
							strategy="afterInteractive"
						/>
						<Script id="google-analytics" strategy="afterInteractive">
							{`
								window.dataLayer = window.dataLayer || [];
								function gtag(){dataLayer.push(arguments);}
								gtag('js', new Date());
								gtag('config', ${JSON.stringify(GA_MEASUREMENT_ID)});
							`}
						</Script>
					</>
				) : null}
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: webSiteJsonLd() }}
				/>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: organizationJsonLd() }}
				/>
			</head>
			<body
				className={`${inter.variable} flex min-h-screen flex-col bg-bg-page antialiased`}
			>
				<SiteHeader />
				<div className="flex-1">{children}</div>
				<SiteFooter />
			</body>
		</html>
	);
}
