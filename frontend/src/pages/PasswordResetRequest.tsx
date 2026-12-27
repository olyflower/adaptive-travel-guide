import { useState, useMemo, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { requestPasswordResetRequest } from "../services/AuthService";
import { useTranslation } from "react-i18next";
import * as Yup from "yup";
import AuthLayout from "../components/AuthLayout";
import FormField from "../components/FormField";

type ResetRequestValues = {
	email: string;
};

/**
 * Password Reset Request page component
 * Allows user to request a password reset email by providing their email address
 */
const PasswordResetRequest = () => {
	const { t, i18n } = useTranslation();
	const [message, setMessage] = useState<string | null>(null);
	const [isError, setIsError] = useState<boolean>(false);
	const navigate = useNavigate();

	const validationSchema = useMemo(
		() =>
			Yup.object({
				email: Yup.string()
					.email(t("errors.email_format"))
					.required(t("errors.required")),
			}),
		[t],
	);

	const {
		register,
		handleSubmit,
		trigger,
		formState: { errors, isSubmitted, isSubmitting },
	} = useForm<ResetRequestValues>({
		resolver: yupResolver(validationSchema),
		defaultValues: { email: "" },
	});

	useEffect(() => {
		if (isSubmitted) {
			trigger();
		}
	}, [i18n.language, isSubmitted, trigger]);

	/**
	 * Handles password reset request form submission
	 * Sends email to API to initiate password reset process,
	 * shows success or error message, and redirects to home page on success
	 * @param values - form values (email)
	 */
	const onSubmit = async (values: ResetRequestValues) => {
		setMessage(null);
		try {
			await requestPasswordResetRequest(values.email);
			setMessage("success.email_sent");
			setIsError(false);

			setTimeout(() => navigate("/"), 2000);
		} catch (error) {
			const response = axios.isAxiosError(error)
				? error.response
				: undefined;
			const errorKey =
				response?.status === 404
					? "errors.no_user"
					: "errors.general";
			setMessage(errorKey);
			setIsError(true);
		}
	};

	return (
		<AuthLayout title={t("auth.reset_request")}>
			<form
				noValidate
				onSubmit={handleSubmit(onSubmit)}
				className="space-y-5"
			>
				<FormField
					id="email"
					label={t("auth.email")}
					type="email"
					placeholder="you@example.com"
					autoComplete="email"
					error={errors.email?.message}
					{...register("email")}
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
					disabled={isSubmitting}
					className="mt-2 w-full h-13 rounded-full text-lg font-bold bg-(--color-primary) text-(--color-bg-main) hover:bg-(--color-primary-hover) 
					transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
				>
					{t("auth.reset_request_button")}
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

export default PasswordResetRequest;