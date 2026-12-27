import { useEffect, useRef } from "react";
import type { ComponentType, MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import {
	FaCloudSun,
	FaLanguage,
	FaMapMarkerAlt,
	FaTimes,
} from "react-icons/fa";
import type { StylePreview } from "../data/travelStylesPreview";

interface TravelStyleModalProps {
	style: StylePreview;
	onClose: () => void;
	onSelect: () => void;
}

const benefits: {
	icon: ComponentType<{ size?: number; className?: string }>;
	titleKey: string;
	textKey: string;
}[] = [
	{
		icon: FaMapMarkerAlt,
		titleKey: "previews.smart_route_title",
		textKey: "previews.smart_route_desc",
	},
	{
		icon: FaCloudSun,
		titleKey: "previews.live_data_title",
		textKey: "previews.live_data_desc",
	},
	{
		icon: FaLanguage,
		titleKey: "previews.phrasebook_title",
		textKey: "previews.phrasebook_desc",
	},
];

const TravelStyleModal = ({
	style,
	onClose,
	onSelect,
}: TravelStyleModalProps) => {
	const { t, i18n } = useTranslation();
	const dialogRef = useRef<HTMLDialogElement>(null);

	// Native dialog: closes on Escape and keeps focus inside
	useEffect(() => {
		const dialog = dialogRef.current;
		dialog?.showModal();
		document.body.style.overflow = "hidden";

		return () => {
			dialog?.close();
			document.body.style.overflow = "";
		};
	}, []);

	const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
		if (event.target === event.currentTarget) onClose();
	};

	return (
		<dialog
			ref={dialogRef}
			aria-labelledby="travel-style-title"
			onCancel={(event) => {
				event.preventDefault();
				onClose();
			}}
			onClick={handleBackdropClick}
			className="m-auto w-[calc(100%-2rem)] max-w-4xl max-h-[90dvh] overflow-y-auto rounded-3xl 
			bg-(--color-bg-main) text-(--color-text) shadow-2xl backdrop:bg-black/60"
		>
			<button
				type="button"
				onClick={onClose}
				aria-label={
					i18n.resolvedLanguage === "en" ? "Close" : "Закрити"
				}
				className="absolute top-4 right-4 w-11 h-11 rounded-full flex items-center justify-center 
				hover:bg-(--color-primary)/10 transition-colors cursor-pointer"
			>
				<FaTimes size={18} />
			</button>

			<div className="grid md:grid-cols-2">
				<div className="p-7 md:p-10">
					<h3
						id="travel-style-title"
						className="pr-12 md:pr-0 text-3xl md:text-4xl font-extrabold tracking-tight"
					>
						{t(style.titleKey)}
					</h3>

					<h4 className="mt-8 mb-2 text-lg font-bold">
						{t("plans.places")}
					</h4>
					<ul className="divide-y divide-(--color-primary)/15">
						{style.locations.map(({ nameKey, type }) => (
							<li key={nameKey} className="py-4">
								<p className="text-lg font-semibold">
									{t(nameKey)}
								</p>
								<p className="opacity-75">
									{t(`location_types.${type}`)}
								</p>
							</li>
						))}
					</ul>
				</div>

				<div className="p-7 md:p-10 md:pt-12 flex flex-col bg-(--color-bg-nav-footer)">
					<h4 className="mb-6 pr-12 text-lg font-bold">
						{t("previews.why_register")}
					</h4>

					<ul className="grow space-y-6">
						{benefits.map(({ icon: Icon, titleKey, textKey }) => (
							<li key={titleKey} className="flex gap-4">
								<Icon
									size={22}
									className="mt-0.5 shrink-0 text-(--color-primary)"
								/>
								<div>
									<p className="font-bold">{t(titleKey)}</p>
									<p className="mt-1 text-[15px] leading-relaxed opacity-80">
										{t(textKey)}
									</p>
								</div>
							</li>
						))}
					</ul>

					<button
						type="button"
						onClick={onSelect}
						className="mt-9 h-13 px-6 rounded-full font-bold bg-(--color-primary) text-(--color-bg-main) 
						hover:bg-(--color-primary-hover) transition-colors cursor-pointer"
					>
						{t("previews.want_this_plan")}
					</button>
				</div>
			</div>
		</dialog>
	);
};

export default TravelStyleModal;
