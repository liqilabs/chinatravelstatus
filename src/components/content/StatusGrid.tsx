import { BrandLogo } from "@/components/BrandLogo";

export function StatusGrid({
	items,
}: {
	items: { name: string; status: "blocked" | "available" | "partial"; domain?: string; icon?: string }[];
}) {
	const statusColor = {
		blocked: "bg-status-red",
		available: "bg-status-green",
		partial: "bg-status-amber",
	} as const;

	const statusLabel = {
		blocked: "Blocked",
		available: "Available",
		partial: "Partial",
	} as const;

	return (
		<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
			{items.map((item) => (
				<div
					key={item.name}
					className="flex items-center gap-2 rounded-lg border border-border bg-bg-card px-3 py-2"
				>
					<span
						className={`inline-block h-2 w-2 shrink-0 rounded-full ${statusColor[item.status]}`}
					/>
					{item.icon && (
						<span className="text-sm shrink-0">{item.icon}</span>
					)}
					{item.domain && (
						<BrandLogo domain={item.domain} name={item.name} size={16} />
					)}
					<span className="type-body truncate text-text-primary">{item.name}</span>
					<span className="ml-auto shrink-0 type-caption text-text-secondary">
						{statusLabel[item.status]}
					</span>
				</div>
			))}
		</div>
	);
}
