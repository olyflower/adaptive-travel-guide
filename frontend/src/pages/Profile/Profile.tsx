import { FormProvider } from "react-hook-form";
import { useTranslation } from "react-i18next";
import FormField from "../../components/FormField";
import { usePreferences } from "../../hooks/usePreferences";
import { useProfileForm } from "../../hooks/useProfileForm";
import ChoiceGroup from "./ChoiceGroup";
import PreferencesSection from "./PreferencesSection";

const avatars = [
	{ id: "avatar_1.png", img: "🏕️" },
	{ id: "avatar_2.png", img: "🧗" },
	{ id: "avatar_3.png", img: "🌍" },
	{ id: "avatar_4.png", img: "🎒" },
	{ id: "avatar_5.png", img: "📸" },
];

const sectionClass =
	"py-10 md:py-14 grid lg:grid-cols-[4fr_8fr] gap-6 lg:gap-16 border-t border-(--color-primary)/20";
const headingClass =
	"text-2xl md:text-[32px] leading-tight font-extrabold tracking-tight text-balance";
const getInputClass = (hasError: boolean) =>
	`w-full px-4 rounded-xl border bg-(--color-bg-main) text-base text-(--color-text) 
	placeholder:text-(--color-text)/60 focus:outline-none focus:ring-2 focus:ring-(--color-primary) 
	transition-shadow ${hasError ? "border-(--color-red)" : "border-(--color-text)/50"}`;

const Profile = () => {
	const { t } = useTranslation();
	const { categories } = usePreferences();
	const {
		methods,
		countryOptions,
		selectedAvatar,
		onSubmit,
		isSubmitting,
		isLoading,
		submitError,
	} = useProfileForm();

	const {
		register,
		handleSubmit,
		setValue,
		watch,
		formState: { errors },
	} = methods;

	const { ref: countryRef, ...countryField } = register("country");

	return (
		<section className="max-w-310 min-h-[70vh] mx-auto px-5 py-12 md:py-16 text-(--color-text)">
			<h1 className="mb-8 md:mb-12 text-4xl md:text-[52px] leading-[1.1] font-extrabold tracking-tight">
				{t("nav.profile")}
			</h1>

			{isLoading ? (
				<div
					role="status"
					aria-label={t("plans.loading")}
					className="grid gap-6 animate-pulse motion-reduce:animate-none"
				>
					<div className="h-80 rounded-3xl bg-(--color-bg-nav-footer)" />
					<div className="h-80 rounded-3xl bg-(--color-bg-nav-footer)" />
				</div>
			) : (
				<FormProvider {...methods}>
					<form noValidate onSubmit={handleSubmit(onSubmit)}>
						{/* Personal info */}
						<div className={sectionClass}>
							<h2 className={headingClass}>
								{t("profile.personal_title")}
							</h2>

							<div className="grid sm:grid-cols-2 gap-6">
								<div className="sm:col-span-2">
									<FormField
										id="nickname"
										label={t("profile.nickname")}
										autoComplete="nickname"
										error={errors.nickname?.message}
										{...register("nickname")}
									/>
								</div>

								<FormField
									id="age"
									type="number"
									inputMode="numeric"
									label={t("profile.age")}
									error={errors.age?.message}
									{...register("age")}
								/>

								<div>
									<label
										htmlFor="country"
										className="block mb-1.5 font-semibold"
									>
										{t("profile.country")}
									</label>
									{/* The key redraws the list after the country names are loaded */}
									<select
										key={countryOptions.length}
										id="country"
										aria-invalid={Boolean(errors.country)}
										aria-describedby={
											errors.country
												? "country-error"
												: undefined
										}
										className={`${getInputClass(Boolean(errors.country))} h-12 cursor-pointer`}
										ref={countryRef}
										{...countryField}
										value={watch("country")}
									>
										<option value="">
											{t("profile.not_selected")}
										</option>
										{countryOptions.map(
											({ code, name }) => (
												<option key={code} value={code}>
													{name}
												</option>
											),
										)}
									</select>
									{errors.country && (
										<p
											id="country-error"
											className="mt-1.5 text-sm font-medium text-(--color-red)"
										>
											{errors.country.message}
										</p>
									)}
								</div>

								<ChoiceGroup
									name="gender"
									legend={t("profile.gender")}
									value={watch("gender")}
									options={[
										{
											value: "F",
											label: t("profile.female"),
										},
										{
											value: "M",
											label: t("profile.male"),
										},
									]}
									onChange={(gender) =>
										setValue("gender", gender, {
											shouldDirty: true,
										})
									}
								/>

								<ChoiceGroup
									name="avatar"
									legend={t("profile.avatar")}
									value={selectedAvatar}
									options={avatars.map(({ id, img }) => ({
										value: id,
										label: (
											<span className="-mx-1.5 text-2xl leading-none">
												{img}
											</span>
										),
									}))}
									onChange={(avatar) =>
										setValue("avatar", avatar, {
											shouldDirty: true,
											shouldValidate: true,
										})
									}
								/>
							</div>
						</div>

						{/* Preferences */}
						<div className={sectionClass}>
							<h2 className={headingClass}>
								{t("profile.preferences_title")}
							</h2>

							<div className="grid gap-8">
								<div>
									<label
										htmlFor="preferences_text"
										className="block mb-1.5 font-semibold"
									>
										{t("profile.preferences_text_label")}
									</label>
									<textarea
										id="preferences_text"
										rows={5}
										placeholder={t(
											"profile.preferences_text_placeholder",
										)}
										aria-invalid={Boolean(
											errors.preferences_text,
										)}
										aria-describedby={
											errors.preferences_text
												? "preferences_text-error"
												: undefined
										}
										className={`${getInputClass(Boolean(errors.preferences_text))} py-3 leading-relaxed`}
										{...register("preferences_text")}
									/>
									{errors.preferences_text && (
										<p
											id="preferences_text-error"
											className="mt-1.5 text-sm font-medium text-(--color-red)"
										>
											{errors.preferences_text.message}
										</p>
									)}
								</div>

								<PreferencesSection categories={categories} />

								<div>
									{submitError && (
										<p
											role="alert"
											className="mb-4 font-medium text-(--color-red)"
										>
											{t(submitError)}
										</p>
									)}
									<button
										type="submit"
										disabled={isSubmitting}
										className="w-full sm:w-auto h-13 px-10 rounded-full text-lg font-bold bg-(--color-primary) 
										text-(--color-bg-main) hover:bg-(--color-primary-hover) transition-colors cursor-pointer 
										disabled:opacity-60 disabled:cursor-wait"
									>
										{isSubmitting
											? t("plans.saving")
											: t("profile.save")}
									</button>
								</div>
							</div>
						</div>
					</form>
				</FormProvider>
			)}
		</section>
	);
};

export default Profile;
