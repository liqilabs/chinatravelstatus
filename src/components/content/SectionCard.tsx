export function SectionCard({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	return (
		<section>
			<h2 className="text-xl font-semibold text-text-primary sm:text-2xl">
				{title}
			</h2>
			<div className="mt-4">{children}</div>
		</section>
	);
}
