import type { Metadata } from "next";

import { getTranslations, setRequestLocale } from "next-intl/server";

import { ClientWrapper } from "@/components/ClientWrapper";
import {
  BannerSection,
  IntroductionSection,
  OverviewSection,
  PartnerSection,
  SloganSection,
  StorySection,
  UtilytySection,
} from "@/components/sections";
import { getHomePage } from "@/libs/data";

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
  console.log(home, "home");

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
        <PartnerSection home={home} />
      </ClientWrapper>
    </>
  );
}
