import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaArrowRight, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import { usePlans } from "../hooks/usePlans";
import { formatTripDates } from "../utils/dates";
import { getTranslatedName } from "../utils/translate";

const Plans = () => {
	const { t, i18n } = useTranslation();
	const { plans, loading, error } = usePlans();

	return (
		<section className="max-w-310 min-h-[70vh] mx-auto px-5 py-12 md:py-16 text-(--color-text)">
			<h1 className="mb-8 md:mb-12 text-4xl md:text-[52px] leading-[1.1] font-extrabold tracking-tight">
				{t("plans.my_trips")}
			</h1>

			{loading && (
				<div
					role="status"
					aria-label={t("plans.loading")}
					className="grid md:grid-cols-2 gap-5 md:gap-6 animate-pulse motion-reduce:animate-none"
				>
					{[1, 2].map((item) => (
						<div
							key={item}
							className="h-56 rounded-3xl bg-(--color-bg-nav-footer)"
						/>
					))}
				</div>
			)}

			{!loading && error && (
				<p
					role="alert"
					className="p-7 md:p-10 rounded-3xl bg-(--color-bg-nav-footer) text-xl font-semibold"
				>
					{t(error)}
				</p>
			)}

			{!loading && !error && plans.length === 0 && (
				<div className="p-7 md:p-10 rounded-3xl bg-(--color-bg-nav-footer)">
					<h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
						{t("plans.empty_title")}
					</h2>
					<p className="mt-3 max-w-140 text-lg leading-relaxed">
						{t("plans.empty_text")}
					</p>
					<Link
						to="/"
						onClick={() => window.scrollTo(0, 0)}
						className="mt-6 min-h-12 px-6 inline-flex items-center rounded-full font-bold bg-(--color-primary) 
						text-(--color-bg-main) hover:bg-(--color-primary-hover) transition-colors"
					>
						{t("plans.start_planning")}
					</Link>
				</div>
			)}

			{!loading && !error && plans.length > 0 && (
				<ul className="grid md:grid-cols-2 gap-5 md:gap-6">
					{plans.map((plan) => (
						<li key={plan.id}>
							<Link
								to={`/plans/${plan.id}`}
								className="group h-full p-6 md:p-8 flex flex-col rounded-3xl bg-(--color-bg-nav-footer) 
								focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-(--color-primary)"
							>
								<h2 className="text-3xl md:text-4xl font-extrabold tracking-tight group-hover:text-(--color-primary) transition-colors">
									{getTranslatedName(plan.city, i18n, "name")}
								</h2>

								<div className="mt-5 mb-8 space-y-2 text-lg lining-nums">
									<p className="flex items-center gap-3">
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
									<p className="flex items-center gap-3">
										<FaMapMarkerAlt
											size={16}
											className="shrink-0 text-(--color-primary)"
										/>
										{t("plans.places_count", {
											count: plan.recommendations.length,
										})}
									</p>
								</div>

								<span className="mt-auto inline-flex items-center gap-2.5 font-bold text-(--color-primary)">
									{t("plans.open_plan")}
									<FaArrowRight
										size={14}
										className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
									/>
								</span>
							</Link>
						</li>
					))}
				</ul>
			)}
		</section>
	);
};

export default Plans;
