import { useTranslation } from "react-i18next";
import SkyImage from "../assets/livedata.jpg";

const iconBaseUrl = import.meta.env.VITE_OPENWEATHER_ICON_URL;

/**
 * undefined - still loading, null - failed to load
 */
export type Loadable<T> = T | null | undefined;

export type WeatherInfo = {
	city: string;
	temperature: number;
	icon: string;
};

export type CurrencyInfo = {
	value: string;
	note: string;
};

type LiveDataCardProps = {
	weather: Loadable<WeatherInfo>;
	currency: Loadable<CurrencyInfo>;
};

const Skeleton = () => (
	<div className="space-y-3 animate-pulse">
		<div className="h-12 w-40 rounded-xl bg-white/25" />
		<div className="h-5 w-24 rounded-lg bg-white/25" />
	</div>
);

/**
 * Weather and exchange rate card, used on the home and trip plan pages
 */
const LiveDataCard = ({ weather, currency }: LiveDataCardProps) => {
	const { t } = useTranslation();

	const unavailable = (
		<p className="text-lg font-medium">{t("live_data.unavailable")}</p>
	);

	return (
		<div className="grid md:grid-cols-[1.4fr_1fr] rounded-3xl overflow-hidden text-white lining-nums shadow-[0_18px_40px_-18px_rgba(28,14,38,0.45)]">
			{/* Weather */}
			<div className="relative min-h-50 p-7 flex flex-col justify-between gap-5 bg-[#3a2038]">
				<img
					src={SkyImage}
					alt=""
					className="absolute inset-0 w-full h-full object-cover object-[50%_45%]"
				/>
				<div
					aria-hidden="true"
					className="absolute inset-0 bg-[linear-gradient(90deg,rgba(28,14,38,0.72),rgba(28,14,38,0.3))]"
				/>

				<h2 className="relative font-semibold">
					{t("live_data.weather")}
				</h2>

				<div className="relative">
					{weather === undefined && <Skeleton />}
					{weather === null && unavailable}
					{weather && (
						<div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
							<div className="flex items-center gap-2">
								<img
									src={`${iconBaseUrl}/${weather.icon}@2x.png`}
									alt=""
									className="w-18 h-18 -ml-3 -my-2"
								/>
								<span className="text-6xl md:text-7xl leading-none font-bold tracking-tight">
									{Math.round(weather.temperature)}°C
								</span>
							</div>
							<span className="text-xl md:text-2xl font-bold">
								{weather.city}
							</span>
						</div>
					)}
				</div>
			</div>

			{/* Exchange rate */}
			<div className="min-h-50 p-7 flex flex-col justify-between gap-5 bg-[#6b207e] dark:bg-[#2b1c45]">
				<h2 className="font-semibold">{t("live_data.currency")}</h2>

				{currency === undefined && <Skeleton />}
				{currency === null && unavailable}
				{currency && (
					<div>
						<p className="text-5xl leading-none font-bold tracking-tight">
							{currency.value}
						</p>
						<p className="mt-2 text-lg font-medium">
							{currency.note}
						</p>
					</div>
				)}
			</div>
		</div>
	);
};

export default LiveDataCard;
