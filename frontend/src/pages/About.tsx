import { useTranslation } from "react-i18next";
import {
	FaCloudSun,
	FaDocker,
	FaMoneyBillWave,
	FaPython,
	FaReact,
} from "react-icons/fa";
import { FaMapLocationDot } from "react-icons/fa6";
import { MdRoute } from "react-icons/md";
import {
	SiDjango,
	SiOpenstreetmap,
	SiPostgresql,
	SiTailwindcss,
	SiTypescript,
} from "react-icons/si";
import { TbBrain, TbVectorBezier } from "react-icons/tb";
import ScreenHome from "../assets/Screen_home.webp";
import ScreenMap from "../assets/Screen_map.webp";
import ScreenPlan from "../assets/Screen_plan.webp";
import ScreenRec from "../assets/Screen_rec.webp";

const techGroups = [
	{
		titleKey: "about.tech_backend",
		items: [
			{ icon: FaPython, name: "Python" },
			{ icon: SiDjango, name: "Django REST Framework" },
			{ icon: SiPostgresql, name: "PostgreSQL" },
			{ icon: FaDocker, name: "Docker" },
		],
	},
	{
		titleKey: "about.tech_frontend",
		items: [
			{ icon: SiTypescript, name: "TypeScript" },
			{ icon: FaReact, name: "React" },
			{ icon: SiTailwindcss, name: "TailwindCSS" },
		],
	},
	{
		titleKey: "about.tech_search",
		items: [
			{ icon: TbBrain, name: "Sentence-Transformers" },
			{ icon: TbVectorBezier, name: "pgvector" },
		],
	},
	{
		titleKey: "about.tech_maps",
		items: [
			{ icon: FaMapLocationDot, name: "Leaflet" },
			{ icon: SiOpenstreetmap, name: "OpenStreetMap" },
			{ icon: MdRoute, name: "OpenRouteService" },
		],
	},
	{
		titleKey: "about.tech_data",
		items: [
			{ icon: FaCloudSun, name: "OpenWeatherMap API" },
			{ icon: FaMoneyBillWave, name: "ExchangeRate API" },
		],
	},
];

const containerClass = "max-w-[1240px] mx-auto px-5 py-14 md:py-22";
const headingClass =
	"text-[28px] md:text-[40px] leading-tight font-extrabold tracking-tight text-balance";
const screenClass =
	"w-full h-auto rounded-2xl md:rounded-3xl border border-(--color-primary)/15 shadow-[0_18px_40px_-18px_rgba(28,14,38,0.4)]";

const About = () => {
	const { t } = useTranslation();

	return (
		<div className="text-(--color-text)">
			<title>{t("meta.about_title")}</title>
			<meta name="description" content={t("meta.about_description")} />

			{/* Intro */}
			<section
				className={`${containerClass} grid lg:grid-cols-[5fr_7fr] items-center gap-10 lg:gap-16`}
			>
				<div>
					<h1 className="text-4xl md:text-[52px] leading-[1.1] font-extrabold tracking-tight text-balance">
						{t("about.title")}
					</h1>
					<p className="mt-5 text-lg md:text-xl leading-relaxed">
						{t("about.intro")}
					</p>
				</div>
				<img
					src={ScreenHome}
					alt={t("nav.home")}
					className={screenClass}
				/>
			</section>

			{/* Recommendations */}
			<section className="bg-(--color-bg-nav-footer)">
				<div className={containerClass}>
					<div className="grid lg:grid-cols-[5fr_7fr] gap-5 lg:gap-16 mb-10 md:mb-14">
						<h2 className={headingClass}>
							{t("about.recommendations_title")}
						</h2>
						<p className="text-lg leading-relaxed">
							{t("about.recommendations_text")}
						</p>
					</div>
					<img
						src={ScreenRec}
						alt={t("about.recommendations_title")}
						loading="lazy"
						className={screenClass}
					/>
				</div>
			</section>

			{/* Trip planning */}
			<section className={containerClass}>
				<div className="grid lg:grid-cols-[5fr_7fr] gap-5 lg:gap-16 mb-10 md:mb-14">
					<h2 className={headingClass}>{t("about.routes_title")}</h2>
					<p className="text-lg leading-relaxed">
						{t("about.routes_text")}
					</p>
				</div>
				{/* Column widths match the image proportions, so heights are equal */}
				<div className="grid md:grid-cols-[1.72fr_1.49fr] items-start gap-5">
					<img
						src={ScreenPlan}
						alt={t("plans.my_trips")}
						loading="lazy"
						className={screenClass}
					/>
					<img
						src={ScreenMap}
						alt={t("about.routes_title")}
						loading="lazy"
						className={screenClass}
					/>
				</div>
			</section>

			{/* Technologies */}
			<section className="bg-[#6b207e] dark:bg-[#2b1c45] text-white">
				<div className={containerClass}>
					<h2 className={`${headingClass} mb-8 md:mb-12`}>
						{t("about.tech_title")}
					</h2>
					<dl className="divide-y divide-white/20 border-t border-white/20">
						{techGroups.map(({ titleKey, items }) => (
							<div
								key={titleKey}
								className="grid lg:grid-cols-[5fr_7fr] gap-4 lg:gap-16 py-6 md:py-7"
							>
								<dt className="text-xl font-bold">
									{t(titleKey)}
								</dt>
								<dd>
									<ul className="flex flex-wrap gap-x-8 gap-y-4">
										{items.map(({ icon: Icon, name }) => (
											<li
												key={name}
												className="flex items-center gap-3 text-lg font-medium"
											>
												<Icon
													size={24}
													className="shrink-0"
												/>
												{name}
											</li>
										))}
									</ul>
								</dd>
							</div>
						))}
					</dl>
				</div>
			</section>
		</div>
	);
};

export default About;
