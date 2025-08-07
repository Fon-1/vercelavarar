// import Link from "next/link";
// import { getTranslations, setRequestLocale } from "next-intl/server";
// import { LocaleSwitcher } from "@/components/LocaleSwitcher";
// import { BaseTemplate } from "@/templates/BaseTemplate";
import { ClientWrapper } from '@/components/ClientWrapper';
import { CTASection, FooterSection, HeaderSection } from '@/components/sections';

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

  return (
    <ClientWrapper>
      <HeaderSection />
      {props.children}
      <CTASection />
      <FooterSection />
    </ClientWrapper>
  );
}
