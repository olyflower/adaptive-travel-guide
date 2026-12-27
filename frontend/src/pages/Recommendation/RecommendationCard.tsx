import { useState } from "react";
import type { IconType } from "react-icons";
import {
	FaCheck,
	FaLandmark,
	FaMapMarkerAlt,
	FaPlus,
	FaRegCompass,
	FaShoppingBag,
	FaTicketAlt,
	FaTree,
	FaUtensils,
} from "react-icons/fa";
import { useTranslation } from "react-i18next";
import {
	addLocationToTripPlan,
	clearRecommendationCache,
} from "../../services/RecommendationService";
import { LocationData } from "../../types/location";
import { getTranslatedName } from "../../utils/translate";

type RecommendationCardProps = {
	location: LocationData;
	number: number;
	onAddedToPlan: (planId: number) => void;
	onActiveChange: (isActive: boolean) => void;
};

// Categories are stored in the database, so icons are matched by keywords
const categoryIcons: { pattern: RegExp; icon: IconType }[] = [
	{ pattern: /food|drink|restaurant|cafe/i, icon: FaUtensils },
	{ pattern: /activit|entertain|event/i, icon: FaTicketAlt },
	{ pattern: /nature|park|outdoor|beach/i, icon: FaTree },
	{ pattern: /\barts?\b|museum|cultur|histor|architect/i, icon: FaLandmark },
	{ pattern: /shop|market/i, icon: FaShoppingBag },
];

const getCategoryIcon = (categoryName: string = ""): IconType =>
	categoryIcons.find(({ pattern }) => pattern.test(categoryName))?.icon ??
	FaRegCompass;

const RecommendationCard = ({
	location,
	number,
	onAddedToPlan,
	onActiveChange,
}: RecommendationCardProps) => {
	const { t, i18n } = useTranslation();
	const [isLoading, setIsLoading] = useState(false);
	const [hasError, setHasError] = useState(false);

	const isAdded = location.is_in_trip;
	const name = getTranslatedName(location, i18n, "name");
	const address = getTranslatedName(location, i18n, "address");
	const description = getTranslatedName(location, i18n, "description");
	const category = location.category
		? getTranslatedName(location.category, i18n, "name")
		: "";
	const CategoryIcon = getCategoryIcon(location.category?.name_en);

	const handleAddLocation = async () => {
		if (isLoading || isAdded) return;

		try {
			setIsLoading(true);
			setHasError(false);
			const response = await addLocationToTripPlan(
				location.city.id,
				location.id,
			);
			clearRecommendationCache();
			onAddedToPlan(response.trip_plan_id);
		} catch (error) {
			console.error(error);
			setHasError(true);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<article
			onMouseEnter={() => onActiveChange(true)}
			onMouseLeave={() => onActiveChange(false)}
			onFocus={() => onActiveChange(true)}
			onBlur={() => onActiveChange(false)}
			className="p-5 md:p-7 rounded-3xl bg-(--color-bg-nav-footer) text-(--color-text)"
		>
			<div className="flex items-center justify-between gap-4">
				{category && (
					<p className="flex items-center gap-2.5 font-semibold text-(--color-primary)">
						<CategoryIcon size={18} className="shrink-0" />
						{category}
					</p>
				)}
				{/* Same number as on the map */}
				<span
					aria-hidden="true"
					className="ml-auto shrink-0 w-9 h-9 rounded-full flex items-center justify-center 
					bg-[#6b207e] text-sm font-bold text-white lining-nums"
				>
					{number}
				</span>
			</div>

			<h2 className="mt-3 text-2xl md:text-[28px] leading-tight font-extrabold tracking-tight">
				{name}
			</h2>

			{address && (
				<p className="mt-2 flex items-baseline gap-2 lining-nums">
					<FaMapMarkerAlt
						size={14}
						className="shrink-0 translate-y-0.5 text-(--color-primary)"
					/>
					{address}
				</p>
			)}

			{description && (
				<p className="mt-4 leading-relaxed lining-nums whitespace-pre-line">
					{description}
				</p>
			)}

			{isAdded ? (
				<div className="mt-6 min-h-12 flex flex-wrap items-center gap-x-4 gap-y-1">
					<p className="flex items-center gap-2 font-bold text-green-700 dark:text-green-400">
						<FaCheck size={16} />
						{t("recommendations.added")}
					</p>
					<p className="text-sm opacity-80">
						{t("recommendations.remove_hint")}
					</p>
				</div>
			) : (
				<button
					type="button"
					onClick={handleAddLocation}
					disabled={isLoading}
					className="mt-6 w-full sm:w-auto min-h-12 px-6 inline-flex items-center justify-center gap-2.5 
					rounded-full font-bold bg-(--color-primary) text-(--color-bg-main) 
					hover:bg-(--color-primary-hover) transition-colors cursor-pointer 
					disabled:opacity-60 disabled:cursor-wait"
				>
					<FaPlus size={14} />
					{isLoading
						? t("recommendations.adding")
						: t("recommendations.add")}
				</button>
			)}

			{hasError && (
				<p role="alert" className="mt-3 font-medium text-(--color-red)">
					{t("errors.general")}
				</p>
			)}
		</article>
	);
};

export default RecommendationCard;
