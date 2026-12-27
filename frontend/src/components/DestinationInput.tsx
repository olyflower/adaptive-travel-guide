import { useForm } from "react-hook-form";
import { FaSearch } from "react-icons/fa";
import { useTranslation } from "react-i18next";

interface FormData {
	city: string;
}

interface DestinationInputProps {
	onSearch: (cityName: string) => void;
}

const DestinationInput = ({ onSearch }: DestinationInputProps) => {
	const { t } = useTranslation();

	const { register, handleSubmit, reset } = useForm<FormData>();

	const onSubmit = (data: FormData) => {
		const value = data.city.trim();
		if (value) {
			onSearch(value);
			reset();
		}
	};

	return (
		<form
			onSubmit={handleSubmit(onSubmit)}
			className="flex items-center gap-2 w-full max-w-[580px] p-1.5 rounded-full bg-(--color-bg-main) 
			shadow-lg focus-within:ring-3 focus-within:ring-(--color-primary)"
		>
			<input
				{...register("city")}
				type="text"
				placeholder={t("hero.destination")}
				aria-label={t("hero.destination")}
				className="flex-1 min-w-0 h-12 pl-5 pr-2 bg-transparent text-base md:text-lg font-medium 
				text-(--color-text) placeholder:text-(--color-text)/65 focus:outline-none"
			/>

			<button
				type="submit"
				aria-label={t("hero.search")}
				className="shrink-0 h-12 min-w-12 px-4 sm:px-5 inline-flex items-center justify-center gap-2.5 
				rounded-full font-bold bg-(--color-primary) text-(--color-bg-main) 
				hover:bg-(--color-primary-hover) transition-colors cursor-pointer"
			>
				<FaSearch size={16} />
				<span className="hidden sm:inline">{t("hero.search")}</span>
			</button>
		</form>
	);
};

export default DestinationInput;
