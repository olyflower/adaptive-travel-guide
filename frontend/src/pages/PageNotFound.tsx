import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AuthLayout from "../components/AuthLayout";

const PageNotFound = () => {
	const { t } = useTranslation();

	return (
		<AuthLayout title={t("not_found.404")}>
			<p className="text-xl leading-relaxed font-medium">
				{t("not_found.page_not_found")}
			</p>
			<Link
				to="/"
				className="mt-8 h-13 px-8 inline-flex items-center rounded-full text-lg font-bold bg-(--color-primary) 
				text-(--color-bg-main) hover:bg-(--color-primary-hover) transition-colors"
			>
				{t("not_found.return_home")}
			</Link>
		</AuthLayout>
	);
};

export default PageNotFound;
