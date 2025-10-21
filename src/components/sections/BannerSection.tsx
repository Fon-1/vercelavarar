/* eslint-disable style/multiline-ternary */
/* eslint-disable @next/next/no-img-element */
"use client";

import type { Swiper as SwiperType } from "swiper";
import React, { memo, useEffect, useRef, useState } from "react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

type Props = {
  home: any;
};

// Component để render media (ảnh hoặc video)
const MediaElement = memo(({ item }: { item: any }) => {
  // const [hasError, setHasError] = useState(false);
  // const [isLoading, setIsLoading] = useState(true);

  // const handleError = () => {
  // 	setHasError(true);
  // 	setIsLoading(false);
  // };

  // const handleLoad = () => {
  // 	setIsLoading(false);
  // };

  // if (hasError) {
  // 	return (
  // 		<div className="h-screen w-full bg-gray-800 flex items-center justify-center">
  // 			<p className="text-white">Không thể tải media</p>
  // 		</div>
  // 	);
  // }

  return (
    <>
      {/* {isLoading && (
				<div className="absolute inset-0 bg-gray-800 flex items-center justify-center z-10">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
				</div>
			)} */}
      {item.type === "video" ? (
        <video
          src={`${process.env.NEXT_PUBLIC_APP_URL}${item.url}`}
          className="h-screen w-full object-cover"
          autoPlay={true}
          muted
          loop
          playsInline
          preload="metadata"
          // onError={handleError}
          // onLoadedData={handleLoad}
        />
      ) : (
        <img
          src={`${process.env.NEXT_PUBLIC_APP_URL}${item.url}`}
          alt={item.alt}
          className="h-screen w-full object-cover"
          // onError={handleError}
          // onLoad={handleLoad}
        />
      )}
    </>
  );
});

MediaElement.displayName = "MediaElement";

export const BannerSection = memo(({ home }: Props) => {
  const swiperRef = useRef<SwiperType | null>(null);
  const currentSlideIndex = useRef<number>(0);
  const [currentSlideType, setCurrentSlideType] = useState<"image" | "video">(
    "image"
  );

  // Helper function to detect media type
  const getMediaType = (url: string): "image" | "video" => {
    if (!url) {
      return "image";
    }
    const videoExtensions = [
      ".mp4",
      ".webm",
      ".ogg",
      ".avi",
      ".mov",
      ".wmv",
      ".flv",
      ".mkv",
    ];
    const urlLower = url.toLowerCase();
    return videoExtensions.some((ext) => urlLower.includes(ext))
      ? "video"
      : "image";
  };

  // Helper function to get delay based on media type
  const getSlideDelay = (type: "image" | "video"): number => {
    return type === "video" ? 15000 : 4000; // 15 seconds for video, 4 seconds for image
  };

  // Sample media - can be images or videos
  const bannerItems = home?.slider_banner?.map((item: any) => ({
    id: item?.id,
    logo: item?.logo?.url,
    url: item?.image?.url,
    alt: item?.title,
    type: getMediaType(item?.image?.url),
  }));

  // Effect to manage autoplay timing based on current slide type""
  useEffect(() => {
    if (swiperRef.current && bannerItems?.length) {
      const swiper = swiperRef.current;
      const delay = getSlideDelay(currentSlideType);

      if (swiper.autoplay) {
        swiper.autoplay.stop();
        // Update the autoplay delay
        if (
          swiper.params.autoplay &&
          typeof swiper.params.autoplay === "object"
        ) {
          swiper.params.autoplay.delay = delay;
        }
        swiper.autoplay.start();
      }
    }
  }, [currentSlideType, bannerItems]);

  return (
    <section className="banner-section relative  w-full overflow-hidden bg-black">
      {/* Background image slider using Swiper */}
      <div className="swiper banner-swiper w-full">
        <Swiper
          modules={[EffectFade, Navigation, Pagination, Autoplay]}
          effect="fade"
          fadeEffect={{
            crossFade: true,
          }}
          autoplay={{
            delay: bannerItems?.[0] ? getSlideDelay(bannerItems[0].type) : 4000,
            disableOnInteraction: false,
          }}
          speed={1500}
          loop={true}
          pagination={{
            el: ".banner-pagination",
            clickable: true,
          }}
          onSwiper={(swiper: SwiperType) => {
            swiperRef.current = swiper;
            // Set initial slide type
            if (bannerItems?.[0]) {
              setCurrentSlideType(bannerItems[0].type);
            }
          }}
          onSlideChangeTransitionEnd={(swiper: SwiperType) => {
            const realIndex = swiper.realIndex;
            currentSlideIndex.current = realIndex;

            if (bannerItems?.[realIndex]) {
              const slideType = bannerItems[realIndex].type;
              setCurrentSlideType(slideType);
              const newDelay = getSlideDelay(slideType);

              // Force stop and restart autoplay with new delay
              if (swiper.autoplay) {
                swiper.autoplay.stop();

                // Update autoplay parameters
                if (
                  swiper.params.autoplay &&
                  typeof swiper.params.autoplay === "object"
                ) {
                  swiper.params.autoplay.delay = newDelay;
                }

                // Force restart with a small delay to ensure it takes effect
                setTimeout(() => {
                  if (swiper.autoplay && !swiper.autoplay.running) {
                    swiper.autoplay.start();
                  }
                }, 50);
              }
            }
          }}
          className="swiper-wrapper"
        >
          {bannerItems.map((item: any) => (
            <SwiperSlide key={item.id} className="swiper-slide">
              <div className="banner-slide w-full relative">
                <div className="pointer-events-none absolute inset-0 z-2 h-full w-full bg-black/20"></div>
                <MediaElement item={item} />
                {/* {bannerItems.length && (
                  <div className="absolute top-1/2  left-1/2 z-10 flex w-8/10 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-8 text-center md:w-full">
                    <img
                      src={item?.logo}
                      alt=""
                      className="h-auto w-20 md:w-30"
                    />
                    <p className=" text-3xl leading-[1.2] font-medium text-white  uppercase md:text-5xl">
                      {item?.alt}
                    </p>
                  </div>
                )} */}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      {/* Navigation */}
      <div className="top-1/2 left-0 z-10 z-100 flex w-full -translate-y-1/2 justify-between gap-3 px-6 md:absolute hidden md:flex">
        <div
          className="w-10 md:w-16 h-10 md:h-16  border border-white/20 flex items-center justify-center banner-prev-btn backdrop-blur-[4px] bg-[rgba(49,36,18,0.1)] cursor-pointer hover:bg-[rgba(69,95,74,0.1)] transition-colors"
          tabIndex={0}
          role="button"
          aria-label="Previous slide"
          onClick={() => swiperRef.current?.slidePrev()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              swiperRef.current?.slidePrev();
            }
          }}
        >
          <svg
            className="w-5 h-5 md:w-7 md:h-7"
            width="21"
            height="8"
            viewBox="0 0 21 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1.04801 4.35355C0.852747 4.15829 0.852747 3.84171 1.04801 3.64645L4.22999 0.464466C4.42525 0.269204 4.74183 0.269204 4.9371 0.464466C5.13236 0.659728 5.13236 0.976311 4.9371 1.17157L2.10867 4L4.9371 6.82843C5.13236 7.02369 5.13236 7.34027 4.9371 7.53553C4.74183 7.7308 4.42525 7.7308 4.22999 7.53553L1.04801 4.35355ZM20.6016 4L20.6016 4.5L1.40156 4.5L1.40156 4L1.40156 3.5L20.6016 3.5L20.6016 4Z"
              fill="#fff"
            />
          </svg>
        </div>
        <div
          className="w-10 md:w-16 h-10 md:h-16  border border-white/20 flex items-center justify-center banner-next-btn backdrop-blur-[4px] bg-[rgba(49,36,18,0.1)] cursor-pointer hover:bg-[rgba(69,95,74,0.1)] transition-colors"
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
            className="w-5 h-5 md:w-7 md:h-7"
            width="21"
            height="8"
            viewBox="0 0 21 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M19.952 4.35355C20.1473 4.15829 20.1473 3.84171 19.952 3.64645L16.77 0.464466C16.5747 0.269204 16.2582 0.269204 16.0629 0.464466C15.8676 0.659728 15.8676 0.976311 16.0629 1.17157L18.8913 4L16.0629 6.82843C15.8676 7.02369 15.8676 7.34027 16.0629 7.53553C16.2582 7.7308 16.5747 7.7308 16.77 7.53553L19.952 4.35355ZM0.398438 4L0.398438 4.5L19.5984 4.5L19.5984 4L19.5984 3.5L0.398437 3.5L0.398438 4Z"
              fill="#fff"
            />
          </svg>
        </div>
      </div>
      {/* Custom Pagination */}
      <div className="banner-pagination absolute !bottom-4 !left-8 z-3 !w-max md:!bottom-8 md:!left-21"></div>
      {/* Overlay */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-2 h-1/5 w-full bg-[linear-gradient(0deg,_rgba(0,0,0,0.6)_0%,_rgba(0,0,0,0)_100%)]"></div>
      <div className="pointer-events-none absolute top-0 left-0 z-2 h-1/5 w-full rotate-180 bg-[linear-gradient(0deg,_rgba(0,0,0,0.6)_0%,_rgba(0,0,0,0)_100%)] opacity-70"></div>

      {/* Scroll indicator */}
      <div className="absolute bottom-0 left-1/2 z-2 flex -translate-x-1/2 flex-col items-center gap-2.5">
        <p className="tracking-[2.8px] text-white">Scroll Down</p>
        <div className="h-8 w-px border-l border-white"></div>
      </div>
    </section>
  );
});
