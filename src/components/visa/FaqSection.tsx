export function FaqSection({
	faq,
}: {
	faq: { question: string; answer: string }[];
}) {
	return (
		<section className="scroll-mt-24">
			<div className="sm:flex sm:items-center sm:gap-3">
				<h2 className="type-h2 text-text-primary">
					Frequently Asked Questions
				</h2>
				<div className="mt-2 hidden h-px flex-1 bg-border sm:mt-0 sm:block" />
			</div>

			<div className="mt-4 space-y-3 sm:mt-5">
				{faq.map((item) => (
					<details
						key={item.question}
						className="group rounded-lg border border-border bg-bg-card"
					>
						<summary className="type-body flex cursor-pointer list-none items-center justify-between px-4 py-3.5 font-medium text-text-primary [&::-webkit-details-marker]:hidden">
							{item.question}
							<span className="ml-2 text-text-secondary transition-transform group-open:rotate-180">
								▾
							</span>
						</summary>
						<div className="type-body px-4 pb-3.5 text-text-secondary">
							{item.answer}
						</div>
					</details>
				))}
			</div>
		</section>
	);
}
