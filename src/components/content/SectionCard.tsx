export function SectionCard({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	return (
		<section className="scroll-mt-24">
			<div className="sm:flex sm:items-center sm:gap-3">
				<h2 className="type-h2 text-text-primary">
					{title}
				</h2>
				<div className="mt-2 hidden h-px flex-1 bg-border sm:mt-0 sm:block" />
			</div>
			<div className="mt-4 sm:mt-5">{children}</div>
		</section>
	);
}
