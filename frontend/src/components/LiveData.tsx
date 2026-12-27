import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
	getCurrencyByCountry,
	loadExchangeRate,
	loadWeatherData,
	WeatherData,
} from "../services/LiveDataService";
import LiveDataCard, { Loadable } from "./LiveDataCard";

type ExchangeRate = {
	currency: string;
	rate: number;
};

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

	return (
		<section
			aria-label={t("live_data.title")}
			className="relative z-10 max-w-310 mx-auto -mt-18 px-5"
		>
			<LiveDataCard
				weather={weather}
				currency={
					exchange && {
						value: `${formatRate(exchange.rate)} ₴`,
						note: t("live_data.per_unit", {
							currency: exchange.currency,
						}),
					}
				}
			/>
		</section>
	);
};

export default LiveData;
