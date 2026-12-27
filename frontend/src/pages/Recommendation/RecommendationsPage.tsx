import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { useRecommendations } from "../../hooks/useRecommendations";
import { getTranslatedName } from "../../utils/translate";
import RecommendationCard from "./RecommendationCard";
import RecommendationsMap from "./RecommendationsMap";

const columnsClass = "grid lg:grid-cols-[7fr_5fr] items-start gap-5 md:gap-6";

const primaryLinkClass =
	"min-h-12 px-6 inline-flex items-center justify-center gap-2.5 rounded-full font-bold bg-(--color-primary) text-(--color-bg-main) hover:bg-(--color-primary-hover) transition-colors";

const LoadingSkeleton = () => (
	<div className={`${columnsClass} animate-pulse motion-reduce:animate-none`}>
		<div className="grid gap-5 md:gap-6">
			{[1, 2, 3].map((item) => (
				<div
					key={item}
					className="h-64 rounded-3xl bg-(--color-bg-nav-footer)"
				/>
			))}
		</div>
		<div className="h-90 lg:h-160 rounded-3xl bg-(--color-bg-nav-footer)" />
	</div>
);

const RecommendationsPage = () => {
	const { t, i18n } = useTranslation();
	const [searchParams] = useSearchParams();
	const [activeId, setActiveId] = useState<number | null>(null);

	const cityQuery = searchParams.get("city") || "";

	const {
		city,
		recommendations,
		loading,
		error,
		isProfileIncomplete,
		tripPlanId,
		handleLocationAdded,
	} = useRecommendations(cityQuery);

	const cityName = city ? getTranslatedName(city, i18n, "name") : cityQuery;
	const hasRecommendations = !error && recommendations.length > 0;

	return (
		<section className="max-w-[1240px] min-h-[70vh] mx-auto px-5 pt-8 md:pt-12 pb-14 md:pb-22 text-(--color-text)">
			<Link
				to="/"
				className="inline-flex items-center gap-2 min-h-11 font-semibold hover:text-(--color-primary) transition-colors"
			>
				<FaArrowLeft size={14} /> {t("not_found.return_home")}
			</Link>

			<div className="mt-4 mb-8 md:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
				<div>
					<h1 className="text-4xl md:text-[52px] leading-[1.1] font-extrabold tracking-tight text-balance">
						{t("recommendations.title")}{" "}
						<span className="text-(--color-primary)">
							{cityName}
						</span>
					</h1>
					<p className="mt-4 text-lg">
						{t("recommendations.subtitle")}
					</p>
				</div>

				<Link
					to="/plans"
					className="shrink-0 min-h-12 px-6 inline-flex items-center justify-center rounded-full font-bold 
					border border-(--color-primary) text-(--color-primary) hover:bg-(--color-primary)/10 transition-colors"
				>
					{t("recommendations.plan")}
				</Link>
			</div>

			{loading && <LoadingSkeleton />}

			{!loading && !hasRecommendations && (
				<div className="p-7 md:p-10 rounded-3xl bg-(--color-bg-nav-footer)">
					<p
						role={error ? "alert" : "status"}
						className="max-w-[640px] text-xl leading-relaxed font-semibold"
					>
						{t(error ?? "recommendations.empty")}
					</p>
					{isProfileIncomplete && (
						<Link
							to="/profile"
							className={`${primaryLinkClass} mt-6`}
						>
							{t("recommendations.go_to_profile")}
						</Link>
					)}
				</div>
			)}

			{!loading && hasRecommendations && (
				<div className={columnsClass}>
					<div className="grid gap-5 md:gap-6">
						{recommendations.map((location, index) => (
							<RecommendationCard
								key={location.id}
								location={location}
								number={index + 1}
								onAddedToPlan={(planId) =>
									handleLocationAdded(location.id, planId)
								}
								onActiveChange={(isActive) =>
									setActiveId(isActive ? location.id : null)
								}
							/>
						))}
					</div>

					{/* The map stays visible while the list is scrolled */}
					<aside className="lg:sticky lg:top-5 grid gap-4">
						<RecommendationsMap
							locations={recommendations}
							activeId={activeId}
						/>
						{tripPlanId && (
							<Link
								to={`/plans/${tripPlanId}`}
								className={primaryLinkClass}
							>
								{t("plans.go_to_plan")}
								<FaArrowRight size={14} />
							</Link>
						)}
					</aside>
				</div>
			)}
		</section>
	);
};

export default RecommendationsPage;
