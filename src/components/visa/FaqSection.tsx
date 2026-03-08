export function FaqSection({
	faq,
}: {
	faq: { question: string; answer: string }[];
}) {
	return (
		<section>
			<h2 className="text-xl font-semibold text-text-primary sm:text-2xl">
				Frequently Asked Questions
			</h2>

			<div className="mt-4 space-y-2">
				{faq.map((item) => (
					<details
						key={item.question}
						className="group rounded-lg border border-border bg-bg-card"
					>
						<summary className="cursor-pointer px-4 py-3 text-sm font-medium text-text-primary list-none flex items-center justify-between">
							{item.question}
							<span className="ml-2 text-text-secondary transition-transform group-open:rotate-180">
								▾
							</span>
						</summary>
						<div className="px-4 pb-3 text-sm text-text-secondary">
							{item.answer}
						</div>
					</details>
				))}
			</div>
		</section>
	);
}
