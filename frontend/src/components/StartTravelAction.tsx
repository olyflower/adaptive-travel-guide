import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext";
import travelImg from "../assets/sta_image.webp";

const StartTravelAction = () => {
	const { t } = useTranslation();
	const { isAuthenticated } = useAuth();

	return (
		<section className="max-w-[1240px] mx-auto px-5 py-14 md:py-22">
			<div className="relative flex items-end md:items-center min-h-120 md:min-h-105 overflow-hidden rounded-3xl bg-[#2b2230] text-white">
				<img
					src={travelImg}
					alt={t("sta.img_alt")}
					loading="lazy"
					className="absolute inset-0 w-full h-full object-cover md:object-left"
				/>

				{/* Dark overlay: from the bottom on phones, from the left on desktop */}
				<div
					aria-hidden="true"
					className="absolute inset-0 
					bg-[linear-gradient(0deg,rgba(28,14,38,0.94)_0%,rgba(28,14,38,0.8)_38%,rgba(28,14,38,0)_68%)]
					md:bg-[linear-gradient(90deg,rgba(28,14,38,0.9)_0%,rgba(28,14,38,0.74)_34%,rgba(28,14,38,0)_62%)]"
				/>

				<div className="relative p-7 md:p-14">
					<h2 className="md:max-w-[440px] text-[28px] md:text-[40px] leading-tight font-extrabold tracking-tight text-balance">
						{t("sta.title")}
					</h2>
					<Link
						to={isAuthenticated ? "/profile" : "/register"}
						onClick={() => window.scrollTo(0, 0)}
						className="mt-6 md:mt-8 h-13 px-8 inline-flex items-center rounded-full text-lg font-bold 
						bg-white text-[#6b207e] hover:bg-[#f0e3f5] transition-colors"
					>
						{t("sta.button")}
					</Link>
				</div>
			</div>
		</section>
	);
};

export default StartTravelAction;
