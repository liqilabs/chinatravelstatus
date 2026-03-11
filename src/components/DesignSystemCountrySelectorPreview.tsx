"use client";

import { useState } from "react";
import { CountryDetector } from "@/components/CountryDetector";

interface CountryOption {
	code: string;
	name: string;
	emoji: string;
}

export function DesignSystemCountrySelectorPreview({
	countries,
	initialCode,
}: {
	countries: CountryOption[];
	initialCode: string;
}) {
	const [selectedCode, setSelectedCode] = useState<string | null>(initialCode);

	return (
		<CountryDetector
			countries={countries}
			selectedCode={selectedCode}
			onSelect={setSelectedCode}
		/>
	);
}
