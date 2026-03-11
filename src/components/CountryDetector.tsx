"use client";

import { useState, useRef, useEffect, useCallback } from "react";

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

	const containerRef = useRef<HTMLDivElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const listRef = useRef<HTMLUListElement>(null);
	const shouldFocusSearchRef = useRef(true);

	const selected = countries.find((c) => c.code === selectedCode);

	const filtered = countries.filter((c) => {
		const q = search.toLowerCase();
		return (
			c.name.toLowerCase().includes(q) ||
			c.code.toLowerCase().includes(q) ||
			c.emoji.includes(search)
		);
	});

	// Reset highlight when filter changes
	useEffect(() => {
		setHighlightIndex(0);
	}, [search]);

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
			<div className="flex h-12 items-center justify-between rounded-xl border border-border bg-bg-card px-4 py-3">
				<span className="type-body text-text-primary">
					{selected ? `${selected.emoji} ${selected.name}` : "Choose country"}
				</span>
				<button
					className="type-body cursor-pointer font-medium text-primary-600"
					type="button"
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
					{selected ? "Change" : "Choose"}
				</button>
			</div>

			{/* Dropdown panel */}
			{isOpen && (
				<div className="absolute left-0 right-0 z-10 mt-2 rounded-xl border border-border bg-bg-card shadow-lg">
					{/* Search input */}
					<div className="p-2">
						<input
							ref={inputRef}
							type="text"
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							onKeyDown={handleKeyDown}
							placeholder="Search country..."
							className="type-body w-full rounded-lg border border-border bg-bg-card px-3 py-2 text-text-primary placeholder:text-text-secondary outline-none focus:ring-1 focus:ring-primary-600"
						/>
					</div>

					{/* Scrollable list */}
					<ul
						ref={listRef}
						role="listbox"
						className="max-h-80 sm:max-h-[400px] overflow-y-auto px-2 pb-2"
					>
						{filtered.length === 0 && (
								<li className="px-3 py-2 type-caption text-text-secondary">
									No countries found
								</li>
						)}
						{filtered.map((country, index) => (
							<li
								key={country.code}
								role="option"
								aria-selected={country.code === selectedCode}
									className={`type-body cursor-pointer rounded-lg px-3 py-2 text-text-primary ${
									index === highlightIndex
										? "bg-primary-600/10"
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
