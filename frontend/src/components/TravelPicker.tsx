import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext";
import { travelStylesPreview, StylePreview } from "../data/travelStylesPreview";
import TravelStyleModal from "./TravelStyleModal";

const TravelStylePicker = () => {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const { isAuthenticated } = useAuth();
	const [selectedStyle, setSelectedStyle] = useState<StylePreview | null>(
		null,
	);

	const handlePlanSelection = () => {
		setSelectedStyle(null);
		window.scrollTo(0, 0);
		navigate(isAuthenticated ? "/profile" : "/register");
	};

	return (
		<section className="max-w-[1240px] mx-auto px-5 pt-16 md:pt-22 pb-12 md:pb-20 text-(--color-text)">
			<h2 className="mb-6 md:mb-8 text-[28px] md:text-[40px] leading-tight font-extrabold tracking-tight">
				{t("travel_picker.title")}
			</h2>

			{/* Two wide cards in the first row, three in the second */}
			<div className="grid gap-4 md:gap-5 md:grid-cols-6">
				{travelStylesPreview.map((style, index) => (
					<button
						key={style.id}
						type="button"
						onClick={() => setSelectedStyle(style)}
						className={`group relative flex items-end overflow-hidden rounded-3xl bg-[#2b2230] text-left text-white 
						cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-3 
						focus-visible:outline-(--color-primary) h-50 ${
							index < 2
								? "md:col-span-3 md:h-75"
								: "md:col-span-2 md:h-65"
						}`}
					>
						<img
							src={style.image}
							alt=""
							loading="lazy"
							className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 
							group-hover:scale-105 motion-reduce:transition-none"
						/>
						{/* Dark overlay keeps the captions readable */}
						<span
							aria-hidden="true"
							className="absolute inset-0 bg-[linear-gradient(0deg,rgba(20,10,28,0.92)_0%,rgba(20,10,28,0.72)_42%,rgba(20,10,28,0)_85%)]"
						/>
						<span className="relative p-5 md:p-6">
							<span className="block text-2xl font-bold">
								{t(style.titleKey)}
							</span>
							<span className="block mt-1.5 leading-snug font-medium">
								{style.locations
									.map(({ nameKey }) => t(nameKey))
									.join("\u00a0· ")}
							</span>
						</span>
					</button>
				))}
			</div>

			{selectedStyle && (
				<TravelStyleModal
					style={selectedStyle}
					onClose={() => setSelectedStyle(null)}
					onSelect={handlePlanSelection}
				/>
			)}
		</section>
	);
};

export default TravelStylePicker;
