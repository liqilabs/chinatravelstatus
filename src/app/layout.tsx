import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "China Travel Status — Can You Visit China?",
	description:
		"Structured, regularly maintained travel status dashboard for foreign visitors to China. Visa, payment, internet, transport, and practical guidance.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<head>
				<link rel="icon" href="/favicon.svg" type="image/svg+xml"></link>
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
