import { useFormContext, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";
import type { ProfileFormValues } from "../../hooks/useProfileForm";
import { Category } from "../../types/preferences";
import { getTranslatedName } from "../../utils/translate";
import ChoiceGroup from "./ChoiceGroup";

interface PreferencesSectionProps {
	categories: Category[];
}

// Value of the "Not selected" option
const NOT_SELECTED = 0;

const PreferencesSection = ({ categories }: PreferencesSectionProps) => {
	const { t, i18n } = useTranslation();
	const { control, setValue } = useFormContext<ProfileFormValues>();
	const selectedOptions =
		useWatch({ control, name: "selectedOptions" }) ?? [];

	const handleChange = (category: Category, optionId: number) => {
		// One option per category: drop the previous one first
		const categoryIds = category.options.map(({ id }) => id);
		const otherOptions = selectedOptions.filter(
			(id) => !categoryIds.includes(id),
		);

		setValue(
			"selectedOptions",
			optionId === NOT_SELECTED
				? otherOptions
				: [...otherOptions, optionId],
			{ shouldDirty: true },
		);
	};

	return (
		<>
			{categories.map((category) => (
				<ChoiceGroup
					key={category.id}
					name={`category-${category.id}`}
					legend={getTranslatedName(category, i18n, "name")}
					value={
						category.options.find(({ id }) =>
							selectedOptions.includes(id),
						)?.id ?? NOT_SELECTED
					}
					options={[
						...category.options.map((option) => ({
							value: option.id,
							label: getTranslatedName(option, i18n, "name"),
						})),
						{
							value: NOT_SELECTED,
							label: t("profile.not_selected"),
						},
					]}
					onChange={(optionId) => handleChange(category, optionId)}
				/>
			))}
		</>
	);
};

export default PreferencesSection;
