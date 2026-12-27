import { useTranslation } from "react-i18next";
import {
	FaCloudSun,
	FaGlobeEurope,
	FaRegCalendarCheck,
	FaRegCompass,
} from "react-icons/fa";

const features = [
	{
		icon: FaRegCompass,
		titleKey: "features.personalization",
		textKey: "previews.smart_route_desc",
	},
	{
		icon: FaCloudSun,
		titleKey: "features.integration",
		textKey: "previews.live_data_desc",
	},
	{
		icon: FaRegCalendarCheck,
		titleKey: "features.aggregators",
		textKey: "features.planning_desc",
	},
	{
		icon: FaGlobeEurope,
		titleKey: "features.culture",
		textKey: "previews.phrasebook_desc",
	},
];

const Features = () => {
	const { t } = useTranslation();

	return (
		<section className="bg-(--color-bg-nav-footer) text-(--color-text)">
			<div className="max-w-[1240px] mx-auto px-5 py-14 md:py-22 grid lg:grid-cols-[5fr_7fr] gap-10 lg:gap-16">
				<h2 className="text-[28px] md:text-[40px] leading-tight font-extrabold tracking-tight text-balance">
					{t("features.title")}
				</h2>

				<ul className="grid sm:grid-cols-2 gap-x-10 gap-y-9 md:gap-y-12">
					{features.map(({ icon: Icon, titleKey, textKey }) => (
						<li key={titleKey}>
							<Icon
								size={30}
								className="text-(--color-primary)"
							/>
							<h3 className="mt-4 text-xl leading-snug font-bold">
								{t(titleKey)}
							</h3>
							<p className="mt-2 leading-relaxed opacity-80">
								{t(textKey)}
							</p>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
};

export default Features;
