import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import FormField from "./FormField";

type TripDatesFormProps = {
	initialStartDate: string | null;
	initialEndDate: string | null;
	isSaving: boolean;
	onSave: (startDate: string | null, endDate: string | null) => Promise<void>;
	onCancel: () => void;
};

type TripDatesFormValues = {
	start_date: string;
	end_date: string;
};

const TripDatesForm = ({
	initialStartDate,
	initialEndDate,
	isSaving,
	onSave,
	onCancel,
}: TripDatesFormProps) => {
	const { t } = useTranslation();

	const schema = yup.object({
		start_date: yup.string().default(""),
		end_date: yup
			.string()
			.default("")
			.test("date-order", t("plans.error_date_order"), function (value) {
				const { start_date } = this.parent;
				if (!start_date || !value) return true;
				return value >= start_date;
			}),
	});

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<TripDatesFormValues>({
		resolver: yupResolver(schema),
		defaultValues: {
			start_date: initialStartDate ?? "",
			end_date: initialEndDate ?? "",
		},
	});

	const onSubmit = async (data: TripDatesFormValues) => {
		await onSave(data.start_date || null, data.end_date || null);
	};

	return (
		<form
			noValidate
			onSubmit={handleSubmit(onSubmit)}
			className="max-w-140 p-5 md:p-7 rounded-3xl bg-(--color-bg-nav-footer) scheme-light dark:scheme-dark"
		>
			<div className="grid sm:grid-cols-2 gap-5">
				<FormField
					id="start_date"
					type="date"
					label={t("plans.start_date")}
					{...register("start_date")}
				/>
				<FormField
					id="end_date"
					type="date"
					label={t("plans.end_date")}
					error={errors.end_date?.message}
					{...register("end_date")}
				/>
			</div>

			<div className="mt-6 flex flex-wrap gap-3">
				<button
					type="submit"
					disabled={isSaving}
					className="min-h-12 px-6 rounded-full font-bold bg-(--color-primary) text-(--color-bg-main) 
					hover:bg-(--color-primary-hover) transition-colors cursor-pointer disabled:opacity-60"
				>
					{isSaving ? t("plans.saving") : t("plans.save_dates")}
				</button>
				<button
					type="button"
					onClick={onCancel}
					disabled={isSaving}
					className="min-h-12 px-6 rounded-full font-bold hover:bg-(--color-primary)/10 transition-colors cursor-pointer"
				>
					{t("plans.cancel")}
				</button>
			</div>
		</form>
	);
};

export default TripDatesForm;
