import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { isProductionHost } from "@/lib/seo";

export function middleware(request: NextRequest) {
	const response = NextResponse.next();

	if (!isProductionHost(request.headers.get("host"))) {
		response.headers.set("X-Robots-Tag", "noindex, nofollow");
	}

	return response;
}

export const config = {
	matcher: [
		"/((?!_next/static|_next/image|favicon.ico|favicon.svg|favicon.png|logo.svg|logo.png|window.svg|globe.svg|next.svg|file.svg).*)",
	],
};
