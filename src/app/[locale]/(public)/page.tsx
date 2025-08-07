// eslint-disable-next-line style/quotes
import type { Metadata } from "next";
// eslint-disable-next-line style/quotes
import { getTranslations, setRequestLocale } from "next-intl/server";

import {
  BannerSection,
  IntroductionSection,
  InvestorSection,
  OverviewSection,
  PartnerSection,
  SloganSection,
  StorySection,
  UtilytySection,
} from '@/components/sections';
import { ClientWrapper } from '@/components/ClientWrapper';

type IIndexProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: IIndexProps): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({
    locale,
    // eslint-disable-next-line style/quotes
    namespace: "Index",
  });

  return {
    // eslint-disable-next-line style/quotes
    title: t("meta_title"),
    // eslint-disable-next-line style/quotes
    description: t("meta_description"),
  };
}

export default async function Index(props: IIndexProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  return (
    <>
      <ClientWrapper>
        <BannerSection />
        <StorySection />
        <OverviewSection />
        <IntroductionSection />
        <UtilytySection />
        <InvestorSection />
        <SloganSection />
        <PartnerSection />
      </ClientWrapper>
    </>
  );
}
