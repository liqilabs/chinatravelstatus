import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { primaryShellLinks, trustShellLinks } from "@/data/shell";

const APP_DIR = resolve(process.cwd(), "src/app");

function routeToPageFile(route: string) {
	const normalized = route === "/" ? "" : route.slice(1);
	return resolve(APP_DIR, normalized, "page.tsx");
}

describe("shell link configuration", () => {
	test("primary shell links match documented order", () => {
		assert.deepStrictEqual(
			primaryShellLinks.map((link) => link.href),
			["/payment", "/internet", "/transport", "/flights", "/hotels"],
		);
	});

	test("updates archive lives in the trust footer links", () => {
		assert.deepStrictEqual(
			trustShellLinks.map((link) => link.href),
			["/about", "/data-sources", "/contact", "/updates"],
		);
	});

	test("trust shell links point to valid app routes", () => {
		for (const link of trustShellLinks) {
			assert.ok(existsSync(routeToPageFile(link.href)), `${link.href} route missing`);
		}
	});
});
