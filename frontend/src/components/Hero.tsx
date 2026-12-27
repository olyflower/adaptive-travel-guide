import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext";
import DestinationInput from "./DestinationInput";
import HeroImage from "../assets/hero_main.webp";

const Hero = () => {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const { isAuthenticated, user } = useAuth();

	const handleSearch = (city: string) => {
		if (!isAuthenticated) {
			navigate("/login");
		} else if (!user?.profile?.profile_complete) {
			navigate("/profile");
		} else {
			navigate(`/recommendations?city=${encodeURIComponent(city)}`);
		}
	};

	return (
		<section className="relative flex items-start md:items-center min-h-[560px] md:min-h-[640px] overflow-hidden bg-[#3b3044]">
			<img
				src={HeroImage}
				alt={t("hero.img_alt")}
				className="absolute inset-0 w-full h-full object-cover object-[61%_50%] md:object-[50%_40%]"
			/>

			{/* Dark overlay on the left keeps the text readable */}
			<div
				aria-hidden="true"
				className="absolute inset-0 
				bg-[linear-gradient(90deg,rgba(28,14,38,0.8)_0%,rgba(28,14,38,0.68)_65%,rgba(28,14,38,0.25)_100%)]
				md:bg-[linear-gradient(90deg,rgba(28,14,38,0.78)_0%,rgba(28,14,38,0.6)_38%,rgba(28,14,38,0)_72%)]"
			/>

			{/* Extra bottom padding leaves room for the weather card */}
			<div className="relative w-full max-w-[1240px] mx-auto px-5 pt-14 pb-34 text-white">
				<h1 className="max-w-[300px] md:max-w-[620px] text-[clamp(2.5rem,5.6vw,4.5rem)] leading-[1.06] font-extrabold tracking-tight text-balance">
					{t("hero.title")}
				</h1>

				<p className="mt-5 mb-9 max-w-[290px] md:max-w-[500px] text-[17px] md:text-xl leading-relaxed font-medium">
					{t("hero.text")}
				</p>

				<DestinationInput onSearch={handleSearch} />
			</div>
		</section>
	);
};

export default Hero;
