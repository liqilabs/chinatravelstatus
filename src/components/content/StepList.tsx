export function StepList({ steps }: { steps: string[] }) {
	return (
		<ol className="space-y-3">
			{steps.map((step, i) => (
				<li key={step} className="flex gap-3 text-sm text-text-primary">
					<span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-50 text-xs font-semibold text-primary-600">
						{i + 1}
					</span>
					{step}
				</li>
			))}
		</ol>
	);
}
