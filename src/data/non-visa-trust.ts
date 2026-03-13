export type VerificationScope =
	| "official_policy"
	| "platform_rule"
	| "maintained_practical_guidance";

export interface NonVisaTrustSource {
	label: string;
	url?: string;
}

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

export const VERIFICATION_SCOPE_LABELS: Record<VerificationScope, string> = {
	official_policy: "Official policy",
	platform_rule: "Platform rule",
	maintained_practical_guidance: "Maintained practical guidance",
};
