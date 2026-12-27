import { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from "react-i18next";
import * as Yup from "yup";
import AuthLayout from "../components/AuthLayout";
import FormField from "../components/FormField";
import GoogleLoginButton from "../components/GoogleLoginButton";

type LoginFormValues = {
	email: string;
	password: string;
};

/**
 * Login page component
 * Renders login form and handles user authentication via email/password
 */
const Login = () => {
	const { t, i18n } = useTranslation();
	const { login } = useAuth();
	const navigate = useNavigate();
	const [message, setMessage] = useState<string | null>(null);

	const validationSchema = useMemo(
		() =>
			Yup.object({
				email: Yup.string()
					.email(t("errors.email_format"))
					.required(t("errors.required")),
				password: Yup.string().required(t("errors.required")),
			}),
		[t],
	);

	const {
		register,
		handleSubmit,
		trigger,
		formState: { errors, isSubmitted, isSubmitting },
	} = useForm<LoginFormValues>({
		resolver: yupResolver(validationSchema),
		defaultValues: {
			email: "",
			password: "",
		},
	});

	useEffect(() => {
		if (isSubmitted) {
			trigger();
		}
	}, [i18n.language, isSubmitted, trigger]);

	/**
	 * Handles form submission and attempts user login.
	 * @param values - email and password from the form
	 */
	const onSubmit = async (values: LoginFormValues) => {
		setMessage(null);
		try {
			await login(values.email, values.password);
			navigate("/");
		} catch (error) {
			const response = axios.isAxiosError(error)
				? error.response
				: undefined;
			const errorKey = response?.data
				? "errors.wrong_email_password"
				: "errors.general";
			setMessage(errorKey);
		}
	};

	return (
		<AuthLayout title={t("auth.login")}>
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

				<FormField
					id="password"
					label={t("auth.password")}
					type="password"
					placeholder={t("auth.placeholder")}
					autoComplete="current-password"
					error={errors.password?.message}
					{...register("password")}
				/>

				<div className="text-right">
					<Link
						to="/forgot-password"
						className="font-medium underline underline-offset-4 hover:text-(--color-primary) transition-colors"
					>
						{t("auth.forgot_password")}
					</Link>
				</div>

				{message && (
					<p role="alert" className="font-medium text-(--color-red)">
						{t(message)}
					</p>
				)}

				<button
					type="submit"
					disabled={isSubmitting}
					className="mt-2 w-full h-13 rounded-full text-lg font-bold bg-(--color-primary) text-(--color-bg-main) hover:bg-(--color-primary-hover) 
					transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
				>
					{t("auth.submit_button")}
				</button>
			</form>

			<div className="my-6 flex items-center gap-4 text-sm">
				<span className="h-px grow bg-(--color-text)/20" />
				{t("auth.or")}
				<span className="h-px grow bg-(--color-text)/20" />
			</div>

			<GoogleLoginButton onSuccess={() => navigate("/")} />

			<p className="mt-8 text-center">
				{t("auth.no_account")}{" "}
				<Link
					to="/register"
					className="font-bold text-(--color-primary) underline underline-offset-4"
				>
					{t("auth.button_register")}
				</Link>
			</p>
		</AuthLayout>
	);
};

export default Login;