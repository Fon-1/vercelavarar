/* eslint-disable react/no-missing-key */
/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";

import { getTranslations, setRequestLocale } from "next-intl/server";

import { getNewsDetail } from "@/libs/data";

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
export default async function Index(
  props: IIndexProps & { params: { locale: string; id: string } }
) {
  const { locale, id } = props.params;
  setRequestLocale(locale);
  const news = await getNewsDetail(locale, id);
  console.log(news, "news");

  return (
    <>
      <div className="pageNewsDetail bg-white">
        <div className="">
          <img
            className="w-full h-[80vh] object-cover"
            src={`${process.env.NEXT_PUBLIC_APP_URL}${news?.image?.url}`}
            alt={news?.title}
          />
        </div>
        <div className="container px-4 md:px-20 py-10">
          <div className=" flex justify-between items-end pb-10">
            <div className="flex">
              <div className="uppercase font-base">{news?.date}</div>
            </div>
          </div>
          <div className="text-2xl font-bold">{news?.name}</div>
          {news?.content.map((item: any) => (
            <>
              {item?.type === "paragraph" && (
                <article
                  className="mt-8"
                  dangerouslySetInnerHTML={{ __html: item?.children[0]?.text }}
                />
              )}
              {item?.type === "image" && (
                <img
                  src={item?.image?.url}
                  alt=""
                  className="mt-8 w-full h-auto"
                />
              )}
            </>
          ))}
        </div>
      </div>
    </>
  );
}
