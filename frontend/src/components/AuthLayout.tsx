import type { ReactNode } from "react";
import heroImage from "../assets/hero_main.webp";

interface AuthLayoutProps {
	title: string;
	children: ReactNode;
}

/**
 * Shared layout for login, registration and password reset pages:
 * form on the left, photo on the right (desktop only)
 */
const AuthLayout = ({ title, children }: AuthLayoutProps) => (
	<section className="grid lg:grid-cols-2 lg:min-h-[calc(100dvh-4.5rem)] text-(--color-text)">
		<title>{`${title} | Adaptive Travel Guide`}</title>
		<div className="flex items-center justify-center px-5 py-12 md:py-16">
			<div className="w-full max-w-105">
				<h1 className="mb-8 text-4xl md:text-[44px] leading-tight font-extrabold tracking-tight text-balance">
					{title}
				</h1>
				{children}
			</div>
		</div>

		<div className="relative hidden lg:block bg-[#3b3044]">
			<img
				src={heroImage}
				alt=""
				className="absolute inset-0 w-full h-full object-cover object-[72%_50%]"
			/>
		</div>
	</section>
);

export default AuthLayout;
