import { useState, useMemo, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from "react-i18next";
import * as Yup from "yup";
import { registerUserRequest } from "../services/AuthService";
import AuthLayout from "../components/AuthLayout";
import FormField from "../components/FormField";
import GoogleLoginButton from "../components/GoogleLoginButton";

type RegisterFormValues = {
	email: string;
	username: string;
	password: string;
	confirmPassword: string;
};

/**
 * Register page component
 * Renders registration form and handles user signup
 */
const Register = () => {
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
				username: Yup.string()
					.min(3, t("errors.min_username"))
					.required(t("errors.required")),
				password: Yup.string()
					.min(8, t("errors.min_password"))
					.required(t("errors.required")),
				confirmPassword: Yup.string()
					.oneOf([Yup.ref("password")], t("errors.password_mismatch"))
					.required(t("errors.required")),
			}),
		[t],
	);

	const {
		register,
		handleSubmit,
		trigger,
		formState: { errors, isSubmitted, isSubmitting },
	} = useForm<RegisterFormValues>({
		resolver: yupResolver(validationSchema),
		defaultValues: {
			email: "",
			username: "",
			password: "",
			confirmPassword: "",
		},
	});

	useEffect(() => {
		if (isSubmitted) {
			trigger();
		}
	}, [i18n.language, isSubmitted, trigger]);

	/**
	 * Handles form submission and registers a new user
	 * Then logs in the user and navigates to home page
	 * @param values - form values (email, username, password, confirmPassword)
	 */
	const onSubmit = async (values: RegisterFormValues) => {
		setMessage(null);
		try {
			await registerUserRequest(
				values.email,
				values.username,
				values.password,
			);
			await login(values.email, values.password);
			navigate("/");
		} catch (error) {
			const response = axios.isAxiosError(error)
				? error.response
				: undefined;

			if (response?.data?.details?.email) {
				setMessage("errors.exist_user");
			} else {
				setMessage("errors.general");
			}
		}
	};

	return (
		<AuthLayout title={t("auth.register")}>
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
					id="username"
					label={t("auth.username")}
					placeholder="mandrivnyk123"
					autoComplete="username"
					error={errors.username?.message}
					{...register("username")}
				/>

				<FormField
					id="password"
					label={t("auth.password")}
					type="password"
					placeholder={t("auth.placeholder")}
					autoComplete="new-password"
					error={errors.password?.message}
					{...register("password")}
				/>

				<FormField
					id="confirmPassword"
					label={t("auth.password_confirm")}
					type="password"
					placeholder={t("auth.placeholder_confirm")}
					autoComplete="new-password"
					error={errors.confirmPassword?.message}
					{...register("confirmPassword")}
				/>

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
					{t("auth.button_register")}
				</button>
			</form>

			<div className="my-6 flex items-center gap-4 text-sm">
				<span className="h-px grow bg-(--color-text)/20" />
				{t("auth.or")}
				<span className="h-px grow bg-(--color-text)/20" />
			</div>

			<GoogleLoginButton onSuccess={() => navigate("/")} />

			<p className="mt-8 text-center">
				{t("auth.have_account")}{" "}
				<Link
					to="/login"
					className="font-bold text-(--color-primary) underline underline-offset-4"
				>
					{t("auth.submit_button")}
				</Link>
			</p>
		</AuthLayout>
	);
};

export default Register;