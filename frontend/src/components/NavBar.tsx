import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaBars, FaChevronDown, FaTimes, FaUserCircle } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import Logo from "../assets/logo.svg";
import { useAuth } from "../context/AuthContext";
import GoogleLoginButton from "./GoogleLoginButton";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
	{ to: "/", labelKey: "nav.home" },
	{ to: "/about", labelKey: "nav.about" },
	{ to: "/contacts", labelKey: "nav.contacts" },
];

const Navbar = () => {
	const { t, i18n } = useTranslation();
	const navigate = useNavigate();
	const { user, isAuthenticated, logout } = useAuth();

	// Mobile menu (burger) and desktop dropdown (account / login)
	const [isMobileOpen, setIsMobileOpen] = useState(false);
	const [isDropdownOpen, setIsDropdownOpen] = useState(false);

	const isLoggedIn = isAuthenticated && Boolean(user);
	const displayName = user?.profile?.nickname?.trim() || user?.email;
	const isUkrainian = i18n.resolvedLanguage !== "en";

	const closeMenus = () => {
		setIsMobileOpen(false);
		setIsDropdownOpen(false);
	};

	const toggleLanguage = () => {
		i18n.changeLanguage(isUkrainian ? "en" : "uk");
	};

	const handleLogout = async () => {
		closeMenus();
		await logout();
		navigate("/");
	};

	const navLinkClass = ({ isActive }: { isActive: boolean }) =>
		`py-3 font-semibold transition-colors hover:text-(--color-primary) ${
			isActive ? "text-(--color-primary)" : "text-(--color-text)"
		}`;

	const menuItemClass =
		"block w-full px-5 py-3 text-left font-medium cursor-pointer transition-colors hover:bg-(--color-primary)/10";

	const languageButton = (
		<button
			type="button"
			onClick={toggleLanguage}
			aria-label={
				isUkrainian ? "Switch to English" : "Перемкнути на українську"
			}
			className="h-11 min-w-11 px-2 text-sm font-semibold text-(--color-text) hover:text-(--color-primary) 
			transition-colors cursor-pointer"
		>
			{isUkrainian ? t("footer.ukr") : t("footer.eng")}
		</button>
	);

	// Links shown to a logged-in user, shared by desktop and mobile menus
	const accountLinks = (
		<>
			<Link to="/profile" className={menuItemClass} onClick={closeMenus}>
				{t("nav.profile")}
			</Link>
			<Link to="/plans" className={menuItemClass} onClick={closeMenus}>
				{t("plans.my_trips")}
			</Link>
			<button
				type="button"
				onClick={handleLogout}
				className={`${menuItemClass} text-(--color-red)`}
			>
				{t("auth.logout")}
			</button>
		</>
	);

	return (
		<header className="relative z-50 bg-(--color-bg-main) text-(--color-text) border-b border-(--color-primary)/15">
			<div className="max-w-[1240px] mx-auto h-18 px-5 flex items-center justify-between gap-4">
				<Link
					to="/"
					onClick={closeMenus}
					className="flex items-center gap-2.5 min-h-11"
				>
					<img
						src={Logo}
						alt=""
						className="h-9.5 w-auto dark:brightness-400 dark:saturate-150"
					/>
					<span className="text-base sm:text-lg font-semibold whitespace-nowrap">
						Adaptive{" "}
						<span className="text-(--color-primary)">Travel</span>{" "}
						Guide
					</span>
				</Link>

				{/* Desktop navigation */}
				<nav className="hidden lg:flex items-center gap-8">
					{navLinks.map(({ to, labelKey }) => (
						<NavLink
							key={to}
							to={to}
							end={to === "/"}
							className={navLinkClass}
						>
							{t(labelKey)}
						</NavLink>
					))}
				</nav>

				{/* Desktop actions */}
				<div className="hidden lg:flex items-center gap-2">
					{languageButton}
					<ThemeToggle />

					<div className="relative">
						<button
							type="button"
							onClick={() => setIsDropdownOpen((prev) => !prev)}
							aria-expanded={isDropdownOpen}
							className="flex items-center gap-2 h-11 px-3 font-semibold hover:text-(--color-primary) 
							transition-colors cursor-pointer"
						>
							{isLoggedIn ? (
								<>
									<FaUserCircle
										size={28}
										className="text-(--color-primary)"
									/>
									<span className="max-w-40 truncate">
										{displayName}
									</span>
								</>
							) : (
								t("auth.login")
							)}
							<FaChevronDown
								size={12}
								className={`transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
							/>
						</button>

						{isDropdownOpen && (
							<>
								{/* Invisible layer: click outside closes the dropdown */}
								<div
									className="fixed inset-0 z-10"
									onClick={closeMenus}
								/>
								<div
									className="absolute right-0 top-full mt-2 w-68 z-20 overflow-hidden rounded-2xl 
									bg-(--color-bg-main) border border-(--color-primary)/15 shadow-2xl"
								>
									{isLoggedIn ? (
										<div className="py-2">
											{accountLinks}
										</div>
									) : (
										<div className="p-5 space-y-3">
											<GoogleLoginButton
												onSuccess={closeMenus}
											/>
											<Link
												to="/login"
												onClick={closeMenus}
												className="block py-2 text-center font-semibold hover:text-(--color-primary) 
												transition-colors"
											>
												{t("auth.email")}
											</Link>
										</div>
									)}
								</div>
							</>
						)}
					</div>

					{!isLoggedIn && (
						<Link
							to="/register"
							onClick={closeMenus}
							className="h-11 px-5 inline-flex items-center rounded-full font-bold bg-(--color-primary) 
							text-(--color-bg-main) hover:bg-(--color-primary-hover) transition-colors"
						>
							{t("auth.register")}
						</Link>
					)}
				</div>

				{/* Mobile actions */}
				<div className="flex lg:hidden items-center gap-1">
					<ThemeToggle />
					<button
						type="button"
						onClick={() => setIsMobileOpen((prev) => !prev)}
						aria-label={t("nav.menu")}
						aria-expanded={isMobileOpen}
						className="w-11 h-11 flex items-center justify-center text-(--color-text) cursor-pointer"
					>
						{isMobileOpen ? (
							<FaTimes size={24} />
						) : (
							<FaBars size={24} />
						)}
					</button>
				</div>
			</div>

			{/* Mobile menu */}
			{isMobileOpen && (
				<div
					className="lg:hidden absolute top-full left-0 w-full px-5 py-5 bg-(--color-bg-main) 
					border-b border-(--color-primary)/15 shadow-xl"
				>
					<nav className="flex flex-col text-lg">
						{navLinks.map(({ to, labelKey }) => (
							<NavLink
								key={to}
								to={to}
								end={to === "/"}
								onClick={closeMenus}
								className={navLinkClass}
							>
								{t(labelKey)}
							</NavLink>
						))}
					</nav>

					<div className="mt-4 pt-4 border-t border-(--color-primary)/15">
						{isLoggedIn ? (
							<>
								<p className="mb-2 font-semibold truncate">
									{displayName}
								</p>
								<div className="-mx-5">{accountLinks}</div>
							</>
						) : (
							<div className="space-y-3">
								<Link
									to="/register"
									onClick={closeMenus}
									className="flex items-center justify-center h-12 rounded-full font-bold 
									bg-(--color-primary) text-(--color-bg-main)"
								>
									{t("auth.register")}
								</Link>
								<Link
									to="/login"
									onClick={closeMenus}
									className="flex items-center justify-center h-12 rounded-full font-semibold 
									border border-(--color-primary)/30"
								>
									{t("auth.login")}
								</Link>
								<GoogleLoginButton onSuccess={closeMenus} />
							</div>
						)}
					</div>

					<div className="mt-4 flex justify-center">
						{languageButton}
					</div>
				</div>
			)}
		</header>
	);
};

export default Navbar;
