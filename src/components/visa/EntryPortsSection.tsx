export function EntryPortsSection({
	entryPorts,
}: {
	entryPorts: {
		available: boolean;
		samplePorts: string[];
		totalPorts: number | null;
		regionCount: number | null;
		restriction: string | null;
	};
}) {
	if (!entryPorts.available) return null;

	return (
		<section>
			<h2 className="type-h2 text-text-primary">
				Entry Ports
			</h2>

			{entryPorts.totalPorts && entryPorts.regionCount && (
				<p className="mt-2 type-caption text-text-secondary">
					Available at {entryPorts.totalPorts} ports across {entryPorts.regionCount} regions in China.
				</p>
			)}

			{entryPorts.samplePorts.length > 0 && (
				<p className="mt-3 type-caption text-text-secondary">
					Common entry ports include:
				</p>
			)}

			<div className="mt-3 flex flex-wrap gap-2">
				{entryPorts.samplePorts.map((port) => (
					<span
						key={port}
						className="rounded-full border border-border bg-bg-card px-3 py-1 type-body text-text-primary"
					>
						{port}
					</span>
				))}
			</div>

			{entryPorts.restriction && (
				<p className="mt-3 flex gap-2 type-body text-text-primary">
					<span className="shrink-0 text-status-amber">!</span>
					{entryPorts.restriction}
				</p>
			)}
		</section>
	);
}
