import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import { FaChevronDown } from "react-icons/fa";

interface CountrySelectProps {
	/** Selected country code */
	value: string;
	options: { code: string; name: string }[];
	error?: string;
	onChange: (code: string) => void;
	onBlur: () => void;
}

/**
 * Country list with search.
 * It is drawn on the page itself, not by the operating system
 */
const CountrySelect = ({
	value,
	options,
	error,
	onChange,
	onBlur,
}: CountrySelectProps) => {
	const { t, i18n } = useTranslation();
	const listRef = useRef<HTMLUListElement>(null);
	const [isOpen, setIsOpen] = useState(false);
	const [search, setSearch] = useState("");
	const [activeIndex, setActiveIndex] = useState(0);

	const selectedName = options.find(({ code }) => code === value)?.name ?? "";

	const filteredOptions = useMemo(() => {
		const query = search.trim().toLocaleLowerCase(i18n.language);
		const sorted = [...options].sort((a, b) =>
			a.name.localeCompare(b.name, i18n.language),
		);
		if (!query) return sorted;

		// Names that start with the query go first
		const matches = sorted.filter(({ name }) =>
			name.toLocaleLowerCase(i18n.language).includes(query),
		);
		const startsWithQuery = (name: string) =>
			name.toLocaleLowerCase(i18n.language).startsWith(query);

		return [
			...matches.filter(({ name }) => startsWithQuery(name)),
			...matches.filter(({ name }) => !startsWithQuery(name)),
		];
	}, [options, search, i18n.language]);

	// Keep the highlighted country visible inside the list
	useEffect(() => {
		if (!isOpen) return;
		const list = listRef.current;
		const item = list?.children[activeIndex] as HTMLElement | undefined;
		if (!list || !item) return;

		if (item.offsetTop < list.scrollTop) {
			list.scrollTop = item.offsetTop;
		} else if (
			item.offsetTop + item.offsetHeight >
			list.scrollTop + list.clientHeight
		) {
			list.scrollTop =
				item.offsetTop + item.offsetHeight - list.clientHeight;
		}
	}, [activeIndex, isOpen]);

	const open = () => {
		if (isOpen) return;
		setSearch("");
		setIsOpen(true);
		const sorted = [...options].sort((a, b) =>
			a.name.localeCompare(b.name, i18n.language),
		);
		setActiveIndex(
			Math.max(
				sorted.findIndex(({ code }) => code === value),
				0,
			),
		);
	};

	const close = () => {
		setIsOpen(false);
		setSearch("");
	};

	const select = (code: string) => {
		onChange(code);
		close();
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		switch (event.key) {
			case "ArrowDown":
			case "ArrowUp": {
				event.preventDefault();
				if (!isOpen) {
					open();
					return;
				}
				const step = event.key === "ArrowDown" ? 1 : -1;
				setActiveIndex((index) =>
					Math.min(
						Math.max(index + step, 0),
						filteredOptions.length - 1,
					),
				);
				break;
			}
			case "Enter":
				// Open the list or choose a country instead of submitting the form
				event.preventDefault();
				if (isOpen) {
					const option = filteredOptions[activeIndex];
					if (option) select(option.code);
				} else {
					open();
				}
				break;
			case "Escape":
				close();
				break;
		}
	};

	return (
		<div>
			<label htmlFor="country" className="block mb-1.5 font-semibold">
				{t("profile.country")}
			</label>

			<div className="relative">
				<input
					id="country"
					type="text"
					role="combobox"
					autoComplete="off"
					aria-expanded={isOpen}
					aria-controls="country-list"
					aria-autocomplete="list"
					aria-activedescendant={
						isOpen && filteredOptions[activeIndex]
							? `country-${filteredOptions[activeIndex].code}`
							: undefined
					}
					aria-invalid={Boolean(error)}
					aria-describedby={error ? "country-error" : undefined}
					placeholder={selectedName || t("profile.select_country")}
					value={isOpen ? search : selectedName}
					onClick={open}
					onChange={(event) => {
						setIsOpen(true);
						setSearch(event.target.value);
						setActiveIndex(0);
					}}
					onKeyDown={handleKeyDown}
					onBlur={() => {
						close();
						onBlur();
					}}
					className={`w-full h-12 pl-4 pr-11 rounded-xl border bg-(--color-bg-main) text-base text-(--color-text) 
					placeholder:text-(--color-text)/60 focus:outline-none focus:ring-2 focus:ring-(--color-primary) 
					transition-shadow ${error ? "border-(--color-red)" : "border-(--color-text)/50"}`}
				/>
				<FaChevronDown
					size={13}
					aria-hidden="true"
					className={`absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none transition-transform ${
						isOpen ? "rotate-180" : ""
					}`}
				/>

				{isOpen && (
					<ul
						ref={listRef}
						id="country-list"
						role="listbox"
						aria-label={t("profile.country")}
						// Keeps the focus in the input while the list is clicked or scrolled
						onMouseDown={(event) => event.preventDefault()}
						className="absolute z-20 top-full left-0 mt-2 w-full max-h-72 overflow-y-auto overscroll-contain rounded-xl 
						bg-(--color-bg-main) border border-(--color-text)/50 shadow-xl"
					>
						{filteredOptions.map(({ code, name }, index) => (
							<li
								key={code}
								id={`country-${code}`}
								role="option"
								aria-selected={code === value}
								onClick={() => select(code)}
								onMouseMove={() => setActiveIndex(index)}
								className={`px-4 py-2.5 cursor-pointer ${
									index === activeIndex
										? "bg-(--color-primary)/15"
										: ""
								} ${code === value ? "font-bold text-(--color-primary)" : ""}`}
							>
								{name}
							</li>
						))}
						{filteredOptions.length === 0 && (
							<li className="px-4 py-3">
								{t("profile.country_not_found")}
							</li>
						)}
					</ul>
				)}
			</div>

			{error && (
				<p
					id="country-error"
					className="mt-1.5 text-sm font-medium text-(--color-red)"
				>
					{error}
				</p>
			)}
		</div>
	);
};

export default CountrySelect;
