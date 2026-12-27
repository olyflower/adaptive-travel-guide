import type { i18n as I18n } from "i18next";

/**
 * Returns a translated field value based on the current i18n language
 * Falls back to the default field if a localized version is not available
 */
export const getTranslatedName = (
	item: object,
	i18n: Pick<I18n, "language">,
	field: string = "name",
): string => {
	const lang = i18n.language === "ua" ? "uk" : i18n.language;
	const values = item as Record<string, string | null | undefined>;

	return values[`${field}_${lang}`] || values[field] || "";
};
