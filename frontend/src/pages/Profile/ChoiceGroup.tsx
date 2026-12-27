import type { ReactNode } from "react";

interface ChoiceGroupProps<T extends string | number> {
	legend: string;
	/** Radio group name, must be unique on the page */
	name: string;
	options: { value: T; label: ReactNode }[];
	value: T | null;
	onChange: (value: T) => void;
}

/**
 * Single choice shown as a row of buttons (native radio inputs inside)
 */
const ChoiceGroup = <T extends string | number>({
	legend,
	name,
	options,
	value,
	onChange,
}: ChoiceGroupProps<T>) => (
	<fieldset>
		<legend className="mb-2 font-semibold">{legend}</legend>
		<div className="flex flex-wrap gap-2.5">
			{options.map((option) => (
				<label
					key={option.value}
					className="min-h-11 px-5 inline-flex items-center rounded-full border border-(--color-text)/50 
					font-medium cursor-pointer transition-colors hover:border-(--color-primary) 
					has-checked:bg-(--color-primary) has-checked:border-(--color-primary) has-checked:text-(--color-bg-main) 
					has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--color-primary)"
				>
					<input
						type="radio"
						name={name}
						value={option.value}
						checked={value === option.value}
						onChange={() => onChange(option.value)}
						className="sr-only"
					/>
					{option.label}
				</label>
			))}
		</div>
	</fieldset>
);

export default ChoiceGroup;
