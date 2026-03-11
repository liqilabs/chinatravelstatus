export function SectionCard({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	return (
		<section className="scroll-mt-24">
			<div className="flex items-center gap-3">
				<h2 className="type-h2 shrink-0 text-text-primary">
					{title}
				</h2>
				<div className="h-px flex-1 bg-border" />
			</div>
			<div className="mt-4 sm:mt-5">{children}</div>
		</section>
	);
}
