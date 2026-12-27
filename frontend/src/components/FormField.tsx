import type { ComponentProps } from "react";

interface FormFieldProps extends ComponentProps<"input"> {
	id: string;
	label: string;
	error?: string;
}

/**
 * Text input with a label and a validation message.
 * Spread react-hook-form's register() result into it.
 */
const FormField = ({ id, label, error, ...inputProps }: FormFieldProps) => {
	const errorId = `${id}-error`;

	return (
		<div>
			<label htmlFor={id} className="block mb-1.5 font-semibold">
				{label}
			</label>
			<input
				id={id}
				aria-invalid={Boolean(error)}
				aria-describedby={error ? errorId : undefined}
				className={`w-full h-12 px-4 rounded-xl border bg-(--color-bg-main) text-base text-(--color-text) 
				placeholder:text-(--color-text)/60 focus:outline-none focus:ring-2 focus:ring-(--color-primary) 
				transition-shadow ${error ? "border-(--color-red)" : "border-(--color-text)/50"}`}
				{...inputProps}
			/>
			{error && (
				<p
					id={errorId}
					className="mt-1.5 text-sm font-medium text-(--color-red)"
				>
					{error}
				</p>
			)}
		</div>
	);
};

export default FormField;
