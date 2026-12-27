import { useState, useMemo, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { confirmPasswordResetRequest } from "../services/AuthService";
import { useTranslation } from "react-i18next";
import * as Yup from "yup";
import AuthLayout from "../components/AuthLayout";
import FormField from "../components/FormField";

type ResetConfirmValues = {
	newPassword: string;
	confirmPassword: string;
};

/**
 * Password Reset Confirm page component
 * Allows user to set a new password using UID and token from email link
 */
const PasswordResetConfirm = () => {
	const { t, i18n } = useTranslation();
	const [message, setMessage] = useState<string | null>(null);
	const [isError, setIsError] = useState<boolean>(false);
	const [searchParams] = useSearchParams();
	const navigate = useNavigate();

	const uid = searchParams.get("uid");
	const token = searchParams.get("token");

	useEffect(() => {
		if (!uid || !token) {
			setMessage("errors.invalid_link");
			setIsError(true);
		}
	}, [uid, token]);

	const validationSchema = useMemo(
		() =>
			Yup.object({
				newPassword: Yup.string()
					.min(8, t("errors.min_password"))
					.required(t("errors.required")),
				confirmPassword: Yup.string()
					.oneOf(
						[Yup.ref("newPassword")],
						t("errors.password_mismatch"),
					)
					.required(t("errors.required")),
			}),
		[t],
	);

	const {
		register,
		handleSubmit,
		trigger,
		formState: { errors, isSubmitted, isSubmitting },
	} = useForm<ResetConfirmValues>({
		resolver: yupResolver(validationSchema),
		defaultValues: { newPassword: "", confirmPassword: "" },
	});

	useEffect(() => {
		if (isSubmitted) trigger();
	}, [i18n.language, isSubmitted, trigger]);

	/**
	 * Handles password reset confirmation form submission
	 * Sends new password with UID and token to API, shows success/error message,
	 * and redirects to login page on success
	 * @param values - form values (newPassword, confirmPassword)
	 */
	const onSubmit = async (values: ResetConfirmValues) => {
		setMessage(null);
		if (!uid || !token) {
			setMessage("errors.invalid_link");
			setIsError(true);
			return;
		}

		try {
			await confirmPasswordResetRequest(uid, token, values.newPassword);
			setMessage("success.email_change");
			setIsError(false);
			setTimeout(() => navigate("/login"), 2000);
		} catch (error) {
			const response = axios.isAxiosError(error)
				? error.response
				: undefined;
			const errorKey =
				response?.status === 400
					? "errors.invalid_link"
					: "errors.general";
			setMessage(errorKey);
			setIsError(true);
		}
	};

	return (
		<AuthLayout title={t("auth.reset_confirm")}>
			<form
				noValidate
				onSubmit={handleSubmit(onSubmit)}
				className="space-y-5"
			>
				<FormField
					id="newPassword"
					label={t("auth.new_password")}
					type="password"
					placeholder={t("auth.placeholder")}
					autoComplete="new-password"
					error={errors.newPassword?.message}
					{...register("newPassword")}
				/>

				<FormField
					id="confirmPassword"
					label={t("auth.password_confirm")}
					type="password"
					placeholder={t("auth.placeholder_new_confirm")}
					autoComplete="new-password"
					error={errors.confirmPassword?.message}
					{...register("confirmPassword")}
				/>

				{message && (
					<p
						role={isError ? "alert" : "status"}
						className={`font-medium ${isError ? "text-(--color-red)" : "text-(--color-blue)"}`}
					>
						{t(message)}
					</p>
				)}

				<button
					type="submit"
					disabled={isSubmitting || !uid || !token}
					className="mt-2 w-full h-13 rounded-full text-lg font-bold bg-(--color-primary) text-(--color-bg-main) hover:bg-(--color-primary-hover) 
					transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
				>
					{t("auth.reset_confirm_button")}
				</button>
			</form>

			<p className="mt-8 text-center">
				<Link
					to="/login"
					className="font-bold text-(--color-primary) underline underline-offset-4"
				>
					{t("auth.login")}
				</Link>
			</p>
		</AuthLayout>
	);
};

export default PasswordResetConfirm;
