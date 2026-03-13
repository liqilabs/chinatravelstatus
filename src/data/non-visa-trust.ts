export type VerificationScope =
	| "official_policy"
	| "platform_rule"
	| "maintained_practical_guidance";

export interface UrlBackedTrustSource {
	kind: "url";
	label: string;
	url: string;
}

export interface RecordBackedTrustSource {
	kind: "record";
	label: string;
}

export type NonVisaTrustSource = UrlBackedTrustSource | RecordBackedTrustSource;

export type TrustSource = NonVisaTrustSource;

export interface MaintainedTrustMetadata {
	kind: "maintained";
	sources: readonly NonVisaTrustSource[];
	lastVerified: string;
	verificationScope: VerificationScope;
	covers?: string;
	note?: string;
}

export interface LiveQuoteTrustMetadata {
	kind: "live_quote";
	sources: readonly NonVisaTrustSource[];
	updatedAt: string;
	covers?: string;
	note?: string;
}

export type NonVisaTrustMetadata = MaintainedTrustMetadata | LiveQuoteTrustMetadata;

export interface TrustVerificationItem {
	label: string;
	metadata: NonVisaTrustMetadata;
}

export function urlBackedSource(label: string, url: string): UrlBackedTrustSource {
	return {
		kind: "url",
		label,
		url,
	};
}

export function recordBackedSource(label: string): RecordBackedTrustSource {
	return {
		kind: "record",
		label,
	};
}

export const VERIFICATION_SCOPE_LABELS: Record<VerificationScope, string> = {
	official_policy: "Official policy",
	platform_rule: "Platform rule",
	maintained_practical_guidance: "Maintained practical guidance",
};
