// import Link from "next/link";
// import { getTranslations, setRequestLocale } from "next-intl/server";
// import { LocaleSwitcher } from "@/components/LocaleSwitcher";
// import { BaseTemplate } from "@/templates/BaseTemplate";
import { ClientWrapper } from "@/components/ClientWrapper";
import {
	CTASection,
	FooterSection,
	HeaderSection,
} from "@/components/sections";
import { getFooter, getHeader } from "@/libs/data";

export default async function Layout(props: {
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}) {
	const { locale: _locale } = await props.params;
	// setRequestLocale(locale);
	// const t = await getTranslations({
	//   locale,
	//   namespace: "RootLayout",
	// });

	const header = await getHeader();
	const footer = await getFooter();
	console.log("footer :", footer);

	return (
		<ClientWrapper>
			<HeaderSection header={header} />
			{props.children}
			<CTASection />
			<FooterSection />
		</ClientWrapper>
	);
}
