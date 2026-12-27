import { useTranslation } from "react-i18next";
import { FaArrowRight, FaGithub, FaLinkedin } from "react-icons/fa";

const contactLinks = [
	{
		id: "github",
		label: "GitHub",
		href: "https://github.com/olyflower/",
		icon: FaGithub,
	},
	{
		id: "linkedin",
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/olha-yudina/",
		icon: FaLinkedin,
	},
];

// "https://www.github.com/user/" -> "github.com/user"
// Zero-width spaces let long addresses wrap after a slash on phones
const formatUrl = (url: string) =>
	url
		.replace(/^https?:\/\/(www\.)?/, "")
		.replace(/\/$/, "")
		.replace(/\//g, "/\u200B");

const Contacts = () => {
	const { t } = useTranslation();

	return (
		<section
			className="max-w-[1240px] min-h-[60vh] mx-auto px-5 py-14 md:py-22 text-(--color-text) 
			grid lg:grid-cols-2 items-center gap-10 lg:gap-16"
		>
			<title>{t("meta.contacts_title")}</title>
			<meta name="description" content={t("meta.contacts_description")} />

			<div>
				<h1 className="text-4xl md:text-6xl leading-tight font-extrabold tracking-tight">
					{t("contacts.title")}
				</h1>
				<p className="mt-5 max-w-[540px] text-lg leading-relaxed">
					{t("contacts.text")}
				</p>
			</div>

			<ul className="overflow-hidden rounded-3xl bg-[#6b207e] dark:bg-[#2b1c45] text-white divide-y divide-white/20">
				{contactLinks.map(({ id, label, href, icon: Icon }) => (
					<li key={id}>
						<a
							href={href}
							target="_blank"
							rel="noopener noreferrer"
							className="group flex items-center gap-5 p-6 md:p-9 hover:bg-white/10 
							focus-visible:outline-3 focus-visible:-outline-offset-6 focus-visible:outline-white 
							rounded-3xl transition-colors"
						>
							<Icon size={40} className="shrink-0" />
							<span className="min-w-0 grow">
								<span className="block text-2xl font-bold">
									{label}
								</span>
								<span className="block mt-1 font-medium wrap-anywhere">
									{formatUrl(href)}
								</span>
							</span>
							<FaArrowRight
								size={20}
								className="shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
							/>
						</a>
					</li>
				))}
			</ul>
		</section>
	);
};

export default Contacts;
