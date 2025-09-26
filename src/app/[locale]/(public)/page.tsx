import type { Metadata } from "next";

import { getTranslations, setRequestLocale } from "next-intl/server";

import { ClientWrapper } from "@/components/ClientWrapper";
import {
  BannerSection,
  IntroductionSection,
  NewsSection,
  OverviewSection,
  PartnerSection,
  SloganSection,
  StorySection,
  UtilytySection,
} from "@/components/sections";
import { getHomePage, getHomePage2 } from "@/libs/data";

type IIndexProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: IIndexProps): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({
    locale,
    namespace: "Index",
  });

  return {
    title: t("meta_title"),
    description: t("meta_description"),
  };
}

export default async function Index(props: IIndexProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const home = await getHomePage(locale);
  const home2 = await getHomePage2(locale);

  console.log(home2, "home2");

  return (
    <>
      <ClientWrapper>
        <BannerSection home={home} />
        <StorySection home={home} />
        <OverviewSection home={home} />
        <IntroductionSection home={home} />
        <UtilytySection home={home} />
        {/* <InvestorSection home={home} /> */}

        <SloganSection home={home} />
        <NewsSection home2={home2} locale={locale} />
        <PartnerSection home={home} />

      </ClientWrapper>
    </>
  );
}
