"use client";

import { useState, useRef, useEffect, useCallback, useId } from "react";

interface CountryOption {
	code: string;
	name: string;
	emoji: string;
}

interface CountryDetectorProps {
	countries: CountryOption[];
	selectedCode: string | null;
	onSelect: (code: string) => void;
}

export function CountryDetector({
	countries,
	selectedCode,
	onSelect,
}: CountryDetectorProps) {
	const [isOpen, setIsOpen] = useState(false);
	const [search, setSearch] = useState("");
	const [highlightIndex, setHighlightIndex] = useState(0);
	const listboxId = useId();

	const containerRef = useRef<HTMLDivElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const listRef = useRef<HTMLUListElement>(null);
	const shouldFocusSearchRef = useRef(true);

	const selected = countries.find((c) => c.code === selectedCode);

	const trimmedSearch = search.trim();
	const filtered = countries.filter((c) => {
		const q = trimmedSearch.toLowerCase();
		return (
			c.name.toLowerCase().includes(q) ||
			c.code.toLowerCase().includes(q) ||
			c.emoji.includes(trimmedSearch)
		);
	});
	const activeOptionId =
		isOpen && filtered[highlightIndex]
			? `${listboxId}-option-${filtered[highlightIndex].code}`
			: undefined;

	// Scroll highlighted item into view
	useEffect(() => {
		if (!isOpen || !listRef.current) return;
		const items = listRef.current.children;
		if (items[highlightIndex]) {
			(items[highlightIndex] as HTMLElement).scrollIntoView({
				block: "nearest",
			});
		}
	}, [highlightIndex, isOpen]);

	const shouldAutoFocusSearch = useCallback(() => {
		if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
			return true;
		}

		return !window.matchMedia("(pointer: coarse)").matches;
	}, []);

	// Move focus into the combobox input when opened from keyboard or desktop pointer.
	useEffect(() => {
		if (isOpen && shouldFocusSearchRef.current) {
			inputRef.current?.focus();
		}
	}, [isOpen]);

	// Click outside to close
	useEffect(() => {
		if (!isOpen) return;

		function handleClickOutside(e: MouseEvent) {
			if (
				containerRef.current &&
				!containerRef.current.contains(e.target as Node)
			) {
				setIsOpen(false);
				setSearch("");
			}
		}

		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, [isOpen]);

	const handleSelect = useCallback(
		(code: string) => {
			onSelect(code);
			setIsOpen(false);
			setSearch("");
		},
		[onSelect],
	);

	const toggleOpen = useCallback(() => {
		setIsOpen((prev) => !prev);
		setSearch("");
		setHighlightIndex(0);
	}, []);

	const handleKeyDown = useCallback(
		(e: React.KeyboardEvent) => {
			switch (e.key) {
				case "ArrowDown":
					e.preventDefault();
					setHighlightIndex((prev) =>
						prev < filtered.length - 1 ? prev + 1 : prev,
					);
					break;
				case "ArrowUp":
					e.preventDefault();
					setHighlightIndex((prev) => (prev > 0 ? prev - 1 : 0));
					break;
				case "Enter":
					e.preventDefault();
					if (filtered[highlightIndex]) {
						handleSelect(filtered[highlightIndex].code);
					}
					break;
				case "Escape":
					e.preventDefault();
					setIsOpen(false);
					setSearch("");
					break;
			}
		},
		[filtered, highlightIndex, handleSelect],
	);

	return (
		<div ref={containerRef} className="relative">
			{/* Collapsed state: show selected country + Change button */}
			<div className="flex h-14 items-center justify-between rounded-2xl border border-border/90 bg-white/85 px-4 py-3 shadow-[0_12px_24px_rgba(15,23,42,0.05)] backdrop-blur-sm transition-shadow duration-200 hover:shadow-[0_16px_32px_rgba(15,23,42,0.08)]">
				<span className="type-body font-medium text-text-primary">
					{selected ? `${selected.emoji} ${selected.name}` : "Choose country"}
				</span>
				<button
					className="inline-flex cursor-pointer items-center rounded-full border border-primary-200 bg-primary-50 px-3 py-1.5 type-caption font-semibold text-primary-700 transition-colors hover:border-primary-600/40 hover:bg-white"
					type="button"
					aria-expanded={isOpen}
					aria-haspopup="listbox"
					aria-controls={listboxId}
					onPointerDown={(e) => {
						shouldFocusSearchRef.current =
							e.pointerType !== "touch" && shouldAutoFocusSearch();
					}}
					onKeyDown={(e) => {
						if (
							e.key === "Enter" ||
							e.key === " " ||
							e.key === "ArrowDown"
						) {
							shouldFocusSearchRef.current = true;
						}
					}}
					onClick={toggleOpen}
				>
					{selected ? "Change" : "Choose"} <span aria-hidden="true">▾</span>
				</button>
			</div>

			{/* Dropdown panel */}
			{isOpen && (
				<div className="absolute left-0 right-0 z-10 mt-2 overflow-hidden rounded-2xl border border-border bg-bg-card shadow-[0_24px_60px_rgba(15,23,42,0.16)]">
					{/* Search input */}
					<div className="border-b border-border/80 p-3">
						<input
							ref={inputRef}
							type="text"
							role="combobox"
							aria-label="Search country"
							aria-expanded={isOpen}
							aria-controls={listboxId}
							aria-autocomplete="list"
							aria-activedescendant={activeOptionId}
							value={search}
							onChange={(e) => {
								setSearch(e.target.value);
								setHighlightIndex(0);
							}}
							onKeyDown={handleKeyDown}
							placeholder="Search country..."
							className="w-full rounded-xl border border-border bg-white px-3 py-2.5 text-base leading-normal text-text-primary placeholder:text-text-secondary outline-none focus:ring-2 focus:ring-primary-600/20"
						/>
					</div>

					{/* Scrollable list */}
					<ul
						id={listboxId}
						ref={listRef}
						role="listbox"
						aria-label="Passport countries"
						className="max-h-80 overflow-y-auto p-2 sm:max-h-[400px]"
					>
						{filtered.length === 0 && (
							<li
								role="presentation"
								className="px-3 py-2 type-caption text-text-secondary"
							>
								No countries found
							</li>
						)}
						{filtered.map((country, index) => (
							<li
								key={country.code}
								id={`${listboxId}-option-${country.code}`}
								role="option"
								aria-selected={country.code === selectedCode}
								className={`type-body cursor-pointer rounded-xl px-3 py-2.5 text-text-primary transition-colors ${
									index === highlightIndex
										? "bg-primary-50 text-primary-700"
										: "hover:bg-primary-600/5"
								}`}
								onMouseEnter={() => setHighlightIndex(index)}
								onClick={() => handleSelect(country.code)}
							>
								{country.emoji} {country.name}
							</li>
						))}
					</ul>
				</div>
			)}
		</div>
	);
}
