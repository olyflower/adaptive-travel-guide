import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Logo from "../assets/logo.svg";
import LanguageSwitcher from "./LanguageSwitcher";

const footerLinks = [
	{ to: "/", labelKey: "nav.home" },
	{ to: "/about", labelKey: "nav.about" },
	{ to: "/contacts", labelKey: "nav.contacts" },
];

const Footer = () => {
	const { t } = useTranslation();

	const scrollToTop = () => window.scrollTo(0, 0);

	return (
		<footer className="mt-auto bg-(--color-bg-nav-footer) text-(--color-text)">
			<div className="max-w-[1240px] mx-auto px-5 pt-12 md:pt-16 pb-8">
				<div className="flex flex-col md:flex-row md:justify-between gap-9 md:gap-16">
					<div className="max-w-[440px]">
						<Link
							to="/"
							onClick={scrollToTop}
							className="inline-flex items-center gap-2.5 min-h-11"
						>
							<img
								src={Logo}
								alt=""
								className="h-9.5 w-auto dark:brightness-400 dark:saturate-150"
							/>
							<span className="text-lg font-semibold whitespace-nowrap">
								Adaptive{" "}
								<span className="text-(--color-primary)">
									Travel
								</span>{" "}
								Guide
							</span>
						</Link>
						<p className="mt-3 leading-relaxed opacity-80">
							{t("footer.text")}
						</p>
					</div>

					<nav aria-label={t("footer.navigation")}>
						<ul className="flex flex-wrap md:flex-nowrap gap-x-8">
							{footerLinks.map(({ to, labelKey }) => (
								<li key={to}>
									<Link
										to={to}
										onClick={scrollToTop}
										className="inline-flex items-center min-h-11 font-semibold whitespace-nowrap 
										hover:text-(--color-primary) transition-colors"
									>
										{t(labelKey)}
									</Link>
								</li>
							))}
						</ul>
					</nav>
				</div>

				<div
					className="mt-10 md:mt-14 pt-6 flex flex-wrap items-center justify-between gap-4 
					border-t border-(--color-primary)/20 text-sm"
				>
					<p className="lining-nums opacity-80">
						&copy; {new Date().getFullYear()} Adaptive Travel Guide.{" "}
						{t("footer.rights")}
					</p>
					{/* Cancels the switcher's own top margin */}
					<div className="-mt-4">
						<LanguageSwitcher />
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
