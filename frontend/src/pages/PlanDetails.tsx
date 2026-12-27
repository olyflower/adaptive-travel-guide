import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
	FaArrowLeft,
	FaCalendarAlt,
	FaCar,
	FaMapMarkerAlt,
	FaPlus,
	FaRoute,
	FaTrash,
} from "react-icons/fa";
import LiveDataCard from "../components/LiveDataCard";
import LocationsMap from "../components/LocationsMap";
import TripDatesForm from "../components/TripDatesForm";
import { usePlanDetails } from "../hooks/usePlanDetails";
import { formatTripDates } from "../utils/dates";
import { getTranslatedName } from "../utils/translate";

const pageClass =
	"max-w-[1240px] min-h-[70vh] mx-auto px-5 pt-8 md:pt-12 pb-14 md:pb-22 text-(--color-text)";
const headingClass =
	"mb-6 text-[28px] md:text-[36px] leading-tight font-extrabold tracking-tight";
const primaryButtonClass =
	"min-h-12 px-6 inline-flex items-center justify-center gap-2.5 rounded-full font-bold bg-(--color-primary) text-(--color-bg-main) hover:bg-(--color-primary-hover) transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-wait";
const outlineButtonClass =
	"min-h-12 px-6 inline-flex items-center justify-center gap-2.5 rounded-full font-bold border border-(--color-primary) text-(--color-primary) hover:bg-(--color-primary)/10 transition-colors cursor-pointer";

const PlanDetails = () => {
	const { id } = useParams<{ id: string }>();
	const { t, i18n } = useTranslation();
	const [isEditingDates, setIsEditingDates] = useState(false);
	const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
	const [activeId, setActiveId] = useState<number | null>(null);

	const {
		plan,
		travelInfo,
		route,
		isGeneratingRoute,
		loading,
		isDeleting,
		isUpdatingDates,
		error,
		actionError,
		handleDeletePlan,
		handleRemoveLocation,
		handleUpdateDates,
		handleGenerateRoute,
	} = usePlanDetails(id);

	// After the route is built, places are listed in the visiting order
	const recommendations = useMemo(() => {
		const items = plan?.recommendations ?? [];
		if (!route) return items;

		const order = route.locations.map((location) => location.id);
		return [...items].sort(
			(a, b) =>
				order.indexOf(a.location.id) - order.indexOf(b.location.id),
		);
	}, [plan?.recommendations, route]);

	const mapLocations = useMemo(
		() => recommendations.map(({ location }) => location),
		[recommendations],
	);

	const routeLine = useMemo(
		() =>
			route?.route_geometry.coordinates.map(
				([lon, lat]) => [lat, lon] as [number, number],
			),
		[route],
	);

	const backLink = (
		<Link
			to="/plans"
			className="inline-flex items-center gap-2 min-h-11 font-semibold hover:text-(--color-primary) transition-colors"
		>
			<FaArrowLeft size={14} /> {t("plans.back_to_list")}
		</Link>
	);

	if (loading) {
		return (
			<section className={pageClass}>
				{backLink}
				<div
					role="status"
					aria-label={t("plans.loading")}
					className="mt-6 grid gap-6 animate-pulse motion-reduce:animate-none"
				>
					<div className="h-14 max-w-130 rounded-2xl bg-(--color-bg-nav-footer)" />
					<div className="h-50 rounded-3xl bg-(--color-bg-nav-footer)" />
					<div className="h-90 rounded-3xl bg-(--color-bg-nav-footer)" />
				</div>
			</section>
		);
	}

	if (error || !plan) {
		return (
			<section className={pageClass}>
				{backLink}
				<p
					role="alert"
					className="mt-6 p-7 md:p-10 rounded-3xl bg-(--color-bg-nav-footer) text-xl font-semibold"
				>
					{t(error ?? "plans.not_found")}
				</p>
			</section>
		);
	}

	const cityName = getTranslatedName(plan.city, i18n, "name");
	const countryName = new Intl.DisplayNames(i18n.language, {
		type: "region",
	}).of(plan.city.country_code);
	const recommendationsUrl = `/recommendations?city=${encodeURIComponent(plan.city.name)}`;
	const hasDates = Boolean(plan.start_date || plan.end_date);

	const weather = travelInfo?.weather
		? { ...travelInfo.weather, city: cityName }
		: travelInfo && null;

	const getCurrencyInfo = () => {
		if (!travelInfo?.currency) return travelInfo && null;

		const { from, to, rate } = travelInfo.currency;
		return from === to
			? { value: to, note: t("plans.same_currency") }
			: {
					value: new Intl.NumberFormat(i18n.language, {
						style: "currency",
						currency: to,
						currencyDisplay: "narrowSymbol",
					}).format(rate),
					note: t("live_data.per_unit", { currency: from }),
				};
	};

	const formatDuration = (minutes: number) => {
		const hours = Math.floor(minutes / 60);
		return [
			hours > 0 && `${hours} ${t("plans.hours_short")}`,
			`${minutes % 60} ${t("plans.minutes_short")}`,
		]
			.filter(Boolean)
			.join(" ");
	};

	return (
		<section className={pageClass}>
			{backLink}

			<div className="mt-4 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
				<div>
					<h1 className="text-4xl md:text-[52px] leading-[1.1] font-extrabold tracking-tight text-balance">
						{t("plans.trip_to")}{" "}
						<span className="text-(--color-primary)">
							{cityName}
						</span>
					</h1>
					<div className="mt-4 flex flex-wrap gap-x-7 gap-y-2 text-lg lining-nums">
						<p className="flex items-center gap-2.5">
							<FaCalendarAlt
								size={16}
								className="shrink-0 text-(--color-primary)"
							/>
							{formatTripDates(
								plan.start_date,
								plan.end_date,
								i18n.language,
								t,
							)}
						</p>
						<p className="flex items-center gap-2.5">
							<FaMapMarkerAlt
								size={16}
								className="shrink-0 text-(--color-primary)"
							/>
							{countryName}
						</p>
					</div>
				</div>

				{!isEditingDates && (
					<button
						type="button"
						onClick={() => setIsEditingDates(true)}
						className={`${outlineButtonClass} shrink-0`}
					>
						{hasDates
							? t("plans.edit_dates")
							: t("plans.add_dates")}
					</button>
				)}
			</div>

			{isEditingDates && (
				<div className="mt-6">
					<TripDatesForm
						initialStartDate={plan.start_date}
						initialEndDate={plan.end_date}
						isSaving={isUpdatingDates}
						onSave={async (startDate, endDate) => {
							const success = await handleUpdateDates(
								startDate,
								endDate,
							);
							if (success) setIsEditingDates(false);
						}}
						onCancel={() => setIsEditingDates(false)}
					/>
				</div>
			)}

			{actionError && (
				<p
					role="alert"
					className="mt-6 text-lg font-semibold text-(--color-red)"
				>
					{t(actionError)}
				</p>
			)}

			<div className="mt-8 md:mt-10">
				<LiveDataCard weather={weather} currency={getCurrencyInfo()} />
			</div>

			{/* Places and map */}
			<div className="mt-14 md:mt-20">
				<h2 className={headingClass}>{t("plans.places")}</h2>

				{recommendations.length === 0 ? (
					<div className="p-7 md:p-10 rounded-3xl bg-(--color-bg-nav-footer)">
						<h3 className="text-2xl font-extrabold tracking-tight">
							{t("plans.no_locations")}
						</h3>
						<p className="mt-3 max-w-140 text-lg leading-relaxed">
							{t("plans.no_locations_hint")}
						</p>
						<Link
							to={recommendationsUrl}
							className={`${primaryButtonClass} mt-6`}
						>
							{t("plans.find_recommendations")}
						</Link>
					</div>
				) : (
					<div className="grid lg:grid-cols-[7fr_5fr] items-start gap-5 md:gap-6">
						<div>
							<ol className="grid gap-4">
								{recommendations.map((rec, index) => {
									const { location } = rec;
									const address = getTranslatedName(
										location,
										i18n,
										"address",
									);

									return (
										<li
											key={rec.id}
											onMouseEnter={() =>
												setActiveId(location.id)
											}
											onMouseLeave={() =>
												setActiveId(null)
											}
											className="p-5 md:p-6 flex items-start gap-4 rounded-3xl bg-(--color-bg-nav-footer)"
										>
											<span
												className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center bg-[#6b207e] 
												text-sm font-bold text-white lining-nums"
											>
												{index + 1}
											</span>
											<div className="min-w-0 grow pt-0.5">
												<h3 className="text-xl md:text-2xl leading-tight font-extrabold tracking-tight">
													{getTranslatedName(
														location,
														i18n,
														"name",
													)}
												</h3>
												{address && (
													<p className="mt-1.5 lining-nums">
														{address}
													</p>
												)}
												<p className="mt-3 leading-relaxed lining-nums whitespace-pre-line opacity-85">
													{getTranslatedName(
														location,
														i18n,
														"description",
													)}
												</p>
											</div>
											<button
												type="button"
												onClick={() =>
													handleRemoveLocation(rec.id)
												}
												aria-label={t(
													"plans.remove_location",
												)}
												title={t(
													"plans.remove_location",
												)}
												className="shrink-0 w-11 h-11 -mt-1 -mr-2 rounded-full flex items-center justify-center 
												text-(--color-primary) hover:bg-(--color-red)/10 hover:text-(--color-red) 
												transition-colors cursor-pointer"
											>
												<FaTrash size={16} />
											</button>
										</li>
									);
								})}
							</ol>
							<Link
								to={recommendationsUrl}
								className={`${outlineButtonClass} mt-5`}
							>
								<FaPlus size={14} />
								{t("plans.add_places")}
							</Link>
						</div>

						<aside className="lg:sticky lg:top-5 grid gap-4">
							<LocationsMap
								locations={mapLocations}
								activeId={activeId}
								route={routeLine}
							/>
							{route ? (
								<p className="flex items-center justify-center gap-3 min-h-12 text-lg font-bold lining-nums">
									<FaCar
										size={20}
										className="text-(--color-primary)"
									/>
									{new Intl.NumberFormat(
										i18n.language,
									).format(route.distance_km)}{" "}
									{t("plans.km")} ·{" "}
									{formatDuration(route.duration_min)}
								</p>
							) : (
								<button
									type="button"
									onClick={handleGenerateRoute}
									disabled={isGeneratingRoute}
									className={primaryButtonClass}
								>
									<FaRoute size={16} />
									{isGeneratingRoute
										? t("plans.building_route")
										: t("plans.build_route")}
								</button>
							)}
						</aside>
					</div>
				)}
			</div>

			{/* Phrasebook */}
			{plan.phrases.length > 0 && (
				<div className="mt-14 md:mt-20">
					<h2 className={headingClass}>
						{t("plans.essential_phrases")}
					</h2>
					<dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 border-t border-(--color-primary)/20">
						{plan.phrases.map((phrase) => (
							<div
								key={phrase.phrase_origin}
								className="py-5 border-b border-(--color-primary)/20"
							>
								<dt className="text-xl font-bold">
									{phrase.phrase_origin}
								</dt>
								<dd className="mt-1 text-lg">
									{phrase.phrase_translation}
								</dd>
							</div>
						))}
					</dl>
				</div>
			)}

			{/* Delete plan */}
			<div className="mt-14 md:mt-20 flex flex-wrap items-center gap-x-5 gap-y-3">
				{isConfirmingDelete ? (
					<>
						<p className="font-semibold">
							{t("plans.confirm_delete")}
						</p>
						<button
							type="button"
							onClick={handleDeletePlan}
							disabled={isDeleting}
							className="min-h-12 px-6 rounded-full font-bold bg-[#b3262d] text-white hover:bg-[#8f1c22] 
							transition-colors cursor-pointer disabled:opacity-60"
						>
							{isDeleting
								? t("plans.deleting")
								: t("plans.delete_plan")}
						</button>
						<button
							type="button"
							onClick={() => setIsConfirmingDelete(false)}
							disabled={isDeleting}
							className="min-h-12 px-4 font-bold cursor-pointer hover:text-(--color-primary) transition-colors"
						>
							{t("plans.cancel")}
						</button>
					</>
				) : (
					<button
						type="button"
						onClick={() => setIsConfirmingDelete(true)}
						className="min-h-12 inline-flex items-center gap-2.5 font-bold text-(--color-red) 
						underline-offset-4 hover:underline cursor-pointer"
					>
						<FaTrash size={14} />
						{t("plans.delete_plan")}
					</button>
				)}
			</div>
		</section>
	);
};

export default PlanDetails;
