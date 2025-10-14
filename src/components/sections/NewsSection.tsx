/* eslint-disable @next/next/no-img-element */
"use client";

import { Link } from "@/libs/I18nNavigation";

type Props = {
  home2: any;
  locale: string;
};

export const NewsSection = ({ home2, locale }: Props) => {
  const listNews = home2?.news?.posts;
  console.log(listNews, "listNews");

  return (
    <section className="news-section bg-accent pt-16 md:pt-24">
      <div className="container_frame">
        {/* News Section Title */}
        <div className="mb-10 text-center text-3xl leading-[1.3] font-bold text-primary uppercase md:text-5xl ">
          {home2?.news?.title}
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {listNews?.map((item: any, index: number) => (
            <Link
              href={item?.documentId}
              locale={locale}
              key={index}
              className="flex gap-6 cursor-pointer"
            >
              {/* {JSON.stringify(item)} */}
              <div className="aspect-[3/2] flex-none w-4/10">
                <img
                  className="h-full w-full object-cover cursor-pointer hover:opacity-80 transition-opacity"
                  src={`${process.env.NEXT_PUBLIC_APP_URL}${item?.image?.formats?.small?.url}`}
                  alt=""
                />
              </div>
              <div>
                {/* <div className="mb-1 flex items-center gap-2">
                  <div className="text-xs uppercase text-white/60">hhh</div>
                  <div className="h-1 w-1 bg-[rgba(217,217,217,0.6)]"></div>
                  <div className="text-xs uppercase text-white/60">hhh</div>
                </div> */}
                <div className="mb-4  hover:text-primary line-clamp-2">
                  {item?.name}
                </div>
                <div className="text-xs ">{item?.date}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
