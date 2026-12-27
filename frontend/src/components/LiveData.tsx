import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
	getCurrencyByCountry,
	loadExchangeRate,
	loadWeatherData,
	WeatherData,
} from "../services/LiveDataService";
import SkyImage from "../assets/livedata.jpg";

const iconBaseUrl = import.meta.env.VITE_OPENWEATHER_ICON_URL;

type ExchangeRate = {
	currency: string;
	rate: number;
};

/**
 * undefined - still loading, null - failed to load
 */
type Loadable<T> = T | null | undefined;

const Skeleton = () => (
	<div className="space-y-3 animate-pulse">
		<div className="h-12 w-40 rounded-xl bg-white/25" />
		<div className="h-5 w-24 rounded-lg bg-white/25" />
	</div>
);

const LiveData = () => {
	const { t, i18n } = useTranslation();

	const [weather, setWeather] = useState<Loadable<WeatherData>>(undefined);
	const [exchange, setExchange] = useState<Loadable<ExchangeRate>>(undefined);

	useEffect(() => {
		let isCancelled = false;

		const loadLiveData = async () => {
			const weatherData = await loadWeatherData();
			if (isCancelled) return;

			const isValid = Number.isFinite(weatherData?.temperature);
			setWeather(isValid ? weatherData : null);

			// Show EUR for Ukraine and when the user's country is unknown
			const localCurrency = weatherData?.country
				? getCurrencyByCountry(weatherData.country)
				: "EUR";
			const currency = localCurrency === "UAH" ? "EUR" : localCurrency;

			const rate = await loadExchangeRate(currency, "UAH");
			if (isCancelled) return;

			setExchange(rate === null ? null : { currency, rate });
		};

		loadLiveData();

		return () => {
			isCancelled = true;
		};
	}, []);

	const formatRate = (rate: number) =>
		new Intl.NumberFormat(i18n.language, {
			minimumFractionDigits: 2,
			maximumFractionDigits: 2,
		}).format(rate);

	const unavailable = (
		<p className="text-lg font-medium">{t("live_data.unavailable")}</p>
	);

	return (
		<section
			aria-label={t("live_data.title")}
			className="relative z-10 max-w-[1240px] mx-auto -mt-18 px-5"
		>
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

					{exchange === undefined && <Skeleton />}
					{exchange === null && unavailable}
					{exchange && (
						<div>
							<p className="text-5xl leading-none font-bold tracking-tight">
								{formatRate(exchange.rate)} ₴
							</p>
							<p className="mt-2 text-lg font-medium">
								{t("live_data.per_unit", {
									currency: exchange.currency,
								})}
							</p>
						</div>
					)}
				</div>
			</div>
		</section>
	);
};

export default LiveData;