export function SectionCard({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	return (
		<section>
			<h2 className="type-h2 text-text-primary">
				{title}
			</h2>
			<div className="mt-4">{children}</div>
		</section>
	);
}
