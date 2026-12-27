import { useEffect, useMemo } from "react";
import {
	MapContainer,
	Marker,
	Polyline,
	Popup,
	TileLayer,
	useMap,
} from "react-leaflet";
import L from "leaflet";
import { useTranslation } from "react-i18next";
import { LocationData } from "../types/location";
import { getTranslatedName } from "../utils/translate";

type LocationsMapProps = {
	locations: LocationData[];
	activeId: number | null;
	/** Route line as [lat, lon] points */
	route?: [number, number][];
};

type MapPoint = {
	location: LocationData;
	number: number;
	position: [number, number];
};

/**
 * Marker with the same number as the card in the list
 */
const createNumberIcon = (number: number, isActive: boolean) =>
	L.divIcon({
		className: "",
		html: `<span class="flex items-center justify-center w-9 h-9 rounded-full border-2 border-white shadow-lg text-sm font-bold text-white lining-nums transition-transform ${
			isActive ? "bg-[#12142d] scale-130" : "bg-[#6b207e]"
		}">${number}</span>`,
		iconSize: [36, 36],
		iconAnchor: [18, 18],
		popupAnchor: [0, -20],
	});

/**
 * Zooms the map so that all places are visible
 */
const FitBounds = ({ bounds }: { bounds: L.LatLngBounds }) => {
	const map = useMap();

	useEffect(() => {
		map.fitBounds(bounds, { padding: [45, 45], maxZoom: 15 });
	}, [map, bounds]);

	return null;
};

const LocationsMap = ({
	locations,
	activeId,
	route = [],
}: LocationsMapProps) => {
	const { t, i18n } = useTranslation();

	const points = useMemo<MapPoint[]>(
		() =>
			locations.flatMap((location, index) =>
				location.lat != null && location.lon != null
					? [
							{
								location,
								number: index + 1,
								position: [location.lat, location.lon] as [
									number,
									number,
								],
							},
						]
					: [],
			),
		[locations],
	);

	// The key keeps the zoom when a place is added to the plan
	const boundsKey = JSON.stringify(points.map(({ position }) => position));
	const bounds = useMemo(
		() => L.latLngBounds(JSON.parse(boundsKey) as [number, number][]),
		[boundsKey],
	);

	if (points.length === 0) {
		return (
			<p className="p-6 rounded-3xl bg-(--color-bg-nav-footer) text-center">
				{t("plans.map_not_available")}
			</p>
		);
	}

	return (
		<div
			role="region"
			aria-label={t("plans.map")}
			className="isolate overflow-hidden rounded-3xl"
		>
			<MapContainer
				center={points[0].position}
				zoom={13}
				scrollWheelZoom={false}
				className="h-90 lg:h-[min(640px,calc(100dvh-8rem))] w-full"
			>
				<FitBounds bounds={bounds} />
				<TileLayer
					attribution="&copy; OpenStreetMap contributors"
					url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
				/>
				{route.length > 0 && (
					<Polyline
						positions={route}
						pathOptions={{ color: "#6b207e", weight: 5 }}
					/>
				)}
				{points.map(({ location, number, position }) => {
					const name = getTranslatedName(location, i18n, "name");
					const address = getTranslatedName(
						location,
						i18n,
						"address",
					);
					const isActive = location.id === activeId;

					return (
						<Marker
							key={location.id}
							position={position}
							title={name}
							icon={createNumberIcon(number, isActive)}
							zIndexOffset={isActive ? 1000 : 0}
						>
							<Popup>
								<strong>{name}</strong>
								{address && (
									<>
										<br />
										{address}
									</>
								)}
							</Popup>
						</Marker>
					);
				})}
			</MapContainer>
		</div>
	);
};

export default LocationsMap;
