import type { TFunction } from "i18next";

/**
 * Formats trip dates for the current language,
 * e.g. "5 серпня – 12 серпня 2026 р."
 */
export const formatTripDates = (
	startDate: string | null,
	endDate: string | null,
	language: string,
	t: TFunction,
) => {
	const formatter = new Intl.DateTimeFormat(language, {
		day: "numeric",
		month: "long",
		year: "numeric",
	});
	const dayFormatter = new Intl.DateTimeFormat(language, {
		day: "numeric",
		month: "long",
	});
	// Local midnight, so the day does not shift in other time zones
	const parse = (date: string) => new Date(`${date}T00:00`);

	if (startDate && endDate) {
		const start = parse(startDate);
		const end = parse(endDate);
		// The year is shown once when both dates are in the same year
		const isSameYear = start.getFullYear() === end.getFullYear();
		const startText = (isSameYear ? dayFormatter : formatter).format(start);

		return `${startText} – ${formatter.format(end)}`;
	}
	if (startDate) {
		return `${t("plans.from")} ${formatter.format(parse(startDate))}`;
	}
	if (endDate) {
		return `${t("plans.until")} ${formatter.format(parse(endDate))}`;
	}
	return t("plans.dates_not_set");
};
