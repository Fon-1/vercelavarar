/* eslint-disable @next/next/no-img-element */
"use client";

import type { Swiper as SwiperType } from "swiper";
import { Fancybox } from "@fancyapps/ui";
import { useEffect, useRef } from "react";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "@/libs/I18nNavigation";
import { convertYouTubeToEmbed } from "@/utils/Helpers";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import "swiper/css";
import "swiper/css/navigation";

type Props = {
  home: any;
  locale: string;
};

export const LocationSection = ({ home, locale }: Props) => {
  const swiperRef = useRef<SwiperType | null>(null);

  useEffect(() => {
    // Pre-process data to convert YouTube URLs before binding
    const processedData = document.querySelectorAll("[data-fancybox]");
    processedData.forEach((element) => {
      const href = element.getAttribute("href");
      if (href) {
        const convertedUrl = convertYouTubeToEmbed(href);
        element.setAttribute("href", convertedUrl);
      }
    });

    Fancybox.bind("[data-fancybox]", {
      // Configure for iframe content (YouTube videos)
      Iframe: {
        preload: false,
      },
    } as any);

    return () => {
      Fancybox.destroy();
    };
  }, []);

  const locationSlides = home?.podcards?.podcarts;
  console.log(locationSlides, "locationSlides");
  const listNews = home?.news?.posts;
  console.log(listNews, "listNews");

  const handleSlideChange = (swiper: any) => {
    // Get the real index (considering loop)
    const realIndex = swiper.realIndex;

    const podcastSections = document.querySelectorAll(".podcast-section");
    podcastSections.forEach((section) => {
      section.classList.add("hidden");
    });

    // Show the corresponding podcast section
    const activeSection = document.querySelector(
      `[data-podcast="${realIndex}"]`
    );
    if (activeSection) {
      activeSection.classList.remove("hidden");
    }
  };

  return (
    <section className="location-section py-16 md:py-24">
      {/* Location section content will go here */}
      <div className="container_frame">
        <div
          className="text-3xl md:text-5xl mb-6 md:mb-14 text-white text-center leading-[1.3] uppercase font-bold"
          dangerouslySetInnerHTML={{ __html: home?.podcards?.title || "" }}
        />
        <div className="relative mb-8">
          <Swiper
            className="w-full location-swiper"
            slidesPerView={4}
            spaceBetween={33}
            loop={true}
            modules={[Navigation]}
            navigation={{
              nextEl: ".location-next-btn",
              prevEl: ".location-prev-btn",
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 4,
              },
            }}
            onSlideChange={handleSlideChange}
            onSwiper={(swiper: SwiperType) => {
              swiperRef.current = swiper;
            }}
          >
            {locationSlides?.map((slide: any) => (
              <SwiperSlide key={slide.id}>
                <a
                  href={
                    slide?.released === null || slide?.released === false
                      ? undefined
                      : slide?.link
                  }
                  {...(slide?.released !== null &&
                    slide?.released !== false && {
                      "data-fancybox": "gallery",
                    })}
                  className={
                    slide?.released === null || slide?.released === false
                      ? "cursor-default"
                      : "cursor-pointer"
                  }
                >
                  <div className="img_location overflow-hidden group relative aspect-[292/246]">
                    <img
                      src={
                        slide?.released === null || slide?.released === false
                          ? slide?.image_comming?.formats?.thumbnail?.url
                          : slide?.image &&
                              // eslint-disable-next-line style/indent-binary-ops
                              slide?.image?.length > 0 &&
                              slide?.image[0]?.formats?.small?.url
                            ? slide?.image[0]?.formats?.small?.url
                            : slide?.image_comming?.formats?.thumbnail?.url
                      }
                      alt=""
                      className="h-full w-full object-cover group-hover:scale-140 transition-transform duration-2000 ease-in-out"
                    />
                  </div>
                  <div className="txt_location w-full px-5 py-6">
                    <div className="name mb-3 text-xs text-white uppercase">
                      {slide?.title_cate}
                    </div>
                    <div className="text-base leading-[1.3] font-medium text-white uppercase">
                      {slide?.name}
                    </div>
                  </div>
                </a>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="absolute top-1/2 right-0 md:right-[-40px] z-10 -translate-y-1/2">
            <div
              className="location-next-btn flex h-16 w-16 cursor-pointer items-center justify-center border border-[rgba(135,108,71,0.2)] bg-white/10 backdrop-blur-[44px] transition-colors hover:bg-[rgba(69,95,74,0.1)]"
              tabIndex={0}
              role="button"
              aria-label="Next slide"
              onClick={() => swiperRef.current?.slideNext()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  swiperRef.current?.slideNext();
                }
              }}
            >
              <svg
                width="21"
                height="8"
                viewBox="0 0 21 8"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19.952 4.35355C20.1473 4.15829 20.1473 3.84171 19.952 3.64645L16.77 0.464466C16.5747 0.269204 16.2582 0.269204 16.0629 0.464466C15.8676 0.659728 15.8676 0.976311 16.0629 1.17157L18.8913 4L16.0629 6.82843C15.8676 7.02369 15.8676 7.34027 16.0629 7.53553C16.2582 7.7308 16.5747 7.7308 16.77 7.53553L19.952 4.35355ZM0.398438 4L0.398438 4.5L19.5984 4.5L19.5984 4L19.5984 3.5L0.398437 3.5L0.398438 4Z"
                  fill="white"
                  fillOpacity="0.6"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Podcast Sections - Rendered from Array */}
        <div className="mb-3 text-2xl font-bold text-white">
          {home?.news?.title}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {listNews?.map((item: any, index: number) => (
            <Link
              href={item?.documentId}
              locale={locale}
              key={index}
              className="flex gap-6 cursor-pointer"
            >
              <div className="aspect-[3/2] flex-none w-4/10">
                <img
                  className="h-full w-full object-cover cursor-pointer hover:opacity-80 transition-opacity"
                  src={item?.image?.formats?.small?.url}
                  alt=""
                />
              </div>
              <div>
                {/* <div className="mb-1 flex items-center gap-2">
                  <div className="text-xs uppercase text-white/60">hhh</div>
                  <div className="h-1 w-1 bg-[rgba(217,217,217,0.6)]"></div>
                  <div className="text-xs uppercase text-white/60">hhh</div>
                </div> */}
                <div className="mb-4 text-white hover:text-primary line-clamp-2">
                  {item?.name}
                </div>
                <div className="text-xs text-white/60">{item?.date}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
