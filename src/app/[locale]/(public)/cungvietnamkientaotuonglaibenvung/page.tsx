import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { redirect } from 'next/navigation';
import {
  BlockSection,
  ExhibitionSection,
  GallerySection,
  GiftSection,
  LocationSection,
} from "@/components/sections";

import { getHomePage2 } from "@/libs/data";

redirect('/');

type IAboutProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: IAboutProps): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({
    locale,
    namespace: "About",
  });

  return {
    title: t("meta_title"),
    description: t("meta_description"),
  };
}

export default async function About(props: IAboutProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  // const t = await getTranslations({
  //   locale,
  //   namespace: 'About',
  // });
  const home = await getHomePage2(locale);
  console.log(home, "home");

  return (
    <>
      <div className="emagazine-section">
        <BlockSection home={home} />
        <LocationSection home={home} locale={locale} />
        <ExhibitionSection home={home} />
        <GiftSection home={home} />
        <GallerySection home={home} />
      </div>
    </>
  );
}
