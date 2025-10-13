"use client";

import React, { memo, useEffect, useRef } from "react";
import { EffectFade } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";

type Props = {
  home?: any;
};

export const IntroductionSection = memo(({ home }: Props) => {
  const swiperLeftRef = useRef<any>(null);
  const swiperRightRef = useRef<any>(null);
  const isUpdatingRef = useRef(false);

  useEffect(() => {
    if (!swiperLeftRef.current || !swiperRightRef.current) {
      return;
    }

    const swiperLeft = swiperLeftRef.current;
    const swiperRight = swiperRightRef.current;

    // Sync from left to right using realIndex
    const handleLeftSlideChange = () => {
      if (isUpdatingRef.current) {
        return;
      }

      const currentIndex = swiperLeft.realIndex;

      isUpdatingRef.current = true;
      swiperRight.slideToLoop(currentIndex, 300);

      const timeoutId = setTimeout(() => {
        isUpdatingRef.current = false;
      }, 350);

      return () => clearTimeout(timeoutId);
    };

    // Sync from right to left when clicking on right swiper
    const handleRightSlideChange = () => {
      if (isUpdatingRef.current) {
        return;
      }

      const currentIndex = swiperRight.realIndex;

      isUpdatingRef.current = true;
      swiperLeft.slideToLoop(currentIndex, 300);

      const timeoutId = setTimeout(() => {
        isUpdatingRef.current = false;
      }, 350);

      return () => clearTimeout(timeoutId);
    };

    swiperLeft.on("slideChange", handleLeftSlideChange);
    swiperRight.on("slideChange", handleRightSlideChange);

    // Cleanup
    return () => {
      if (swiperLeft) {
        swiperLeft.off("slideChange", handleLeftSlideChange);
      }
      if (swiperRight) {
        swiperRight.off("slideChange", handleRightSlideChange);
      }
    };
  }, []);

  const handleSlideClick = (index: number) => {
    if (!isUpdatingRef.current && swiperLeftRef.current) {
      isUpdatingRef.current = true;
      swiperLeftRef.current.slideToLoop(index);
      setTimeout(() => {
        isUpdatingRef.current = false;
      }, 350);
    }
  };

  const handleNextClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isUpdatingRef.current && swiperLeftRef.current) {
      swiperLeftRef.current.slideNext();
    }
  };

  const handlePrevClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isUpdatingRef.current && swiperLeftRef.current) {
      swiperLeftRef.current.slidePrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, action: "prev" | "next") => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (action === "prev") {
        handlePrevClick(e as any);
      } else {
        handleNextClick(e as any);
      }
    }
  };

  return (
    <section
      className="introduction-section relative bg-primary"
      x-data="{ activeTab: '2024' }"
      id="introduction"
    >
      {/* Introduction section content will go here */}

      <div className="relative w-full">
        <div className="h-full w-full">
          <div className="inset-0 z-4 flex h-full w-full flex-col md:absolute md:flex-row">
            <div className="!flex h-full w-full flex-col justify-between px-4 pt-16 pb-11 md:w-[43%] md:bg-primary/20 md:px-15 md:pt-19 md:backdrop-blur-[8px]">
              <div
                className="text-center text-3xl leading-[1.3] font-bold text-white uppercase md:text-left md:text-5xl"
                dangerouslySetInnerHTML={{
                  __html: home?.development_journey?.title || "",
                }}
              />
              <div>
                <Swiper
                  className="swiper-left-intro w-full"
                  onSwiper={(swiper) => {
                    swiperLeftRef.current = swiper;
                  }}
                  slidesPerView={1}
                  spaceBetween={10}
                  autoHeight={true}
                  loop={true}
                  initialSlide={0}
                  effect="fade"
                  fadeEffect={{
                    crossFade: true,
                  }}
                  modules={[EffectFade]}
                >
                  {home?.development_journey?.list_item?.map((slide: any) => (
                    <SwiperSlide key={slide.id}>
                      <div>
                        <div className="mb-2.5 text-center text-4xl leading-[1.3] font-medium text-white uppercase md:text-left md:text-6xl">
                          {slide.title}
                        </div>
                        <article className="text-justify leading-[1.5] text-white md:text-left">
                          {slide.content.map(
                            (child: any, childIndex: number) => {
                              if (child.type === "paragraph") {
                                return (
                                  <p key={childIndex} className="mb-4">
                                    {child.children
                                      .map((item: any) => item.text)
                                      .join(" ")}
                                  </p>
                                );
                              } else if (child.type === "list") {
                                return (
                                  <ul
                                    key={childIndex}
                                    className="mb-4 list-disc pl-6"
                                  >
                                    {child.children.map(
                                      (listItem: any, listIndex: number) => (
                                        <li key={listIndex} className="mb-2">
                                          {listItem.children
                                            .map((item: any) => item.text)
                                            .join(" ")}
                                        </li>
                                      )
                                    )}
                                  </ul>
                                );
                              } else {
                                // Fallback for other types
                                return (
                                  <div key={childIndex}>
                                    {child.children
                                      .map((item: any) => item.text)
                                      .join(" ")}
                                  </div>
                                );
                              }
                            }
                          )}
                        </article>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
                <div className="z-10 mt-6 flex justify-center gap-3 md:justify-start">
                  <div
                    className="swiper-prev-btn flex h-10 w-10 cursor-pointer items-center justify-center border border-[rgba(255,255,255,0.2)] transition-colors hover:bg-[rgba(69,95,74,0.1)] md:h-16 md:w-16"
                    tabIndex={0}
                    role="button"
                    aria-label="Previous slide"
                    onClick={handlePrevClick}
                    onKeyDown={(e) => handleKeyDown(e, "prev")}
                  >
                    <svg
                      className="h-4 w-4 md:h-6 md:w-6"
                      width="21"
                      height="8"
                      viewBox="0 0 21 8"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M1.04801 4.35355C0.852747 4.15829 0.852747 3.84171 1.04801 3.64645L4.22999 0.464466C4.42525 0.269204 4.74183 0.269204 4.9371 0.464466C5.13236 0.659728 5.13236 0.976311 4.9371 1.17157L2.10867 4L4.9371 6.82843C5.13236 7.02369 5.13236 7.34027 4.9371 7.53553C4.74183 7.7308 4.42525 7.7308 4.22999 7.53553L1.04801 4.35355ZM20.6016 4L20.6016 4.5L1.40156 4.5L1.40156 4L1.40156 3.5L20.6016 3.5L20.6016 4Z"
                        fill="white"
                      />
                    </svg>
                  </div>
                  <div
                    className="swiper-next-btn flex h-10 w-10 cursor-pointer items-center justify-center border border-[rgba(255,255,255,0.2)] transition-colors hover:bg-[rgba(69,95,74,0.1)] md:h-16 md:w-16"
                    tabIndex={0}
                    role="button"
                    aria-label="Next slide"
                    onClick={handleNextClick}
                    onKeyDown={(e) => handleKeyDown(e, "next")}
                  >
                    <svg
                      className="h-4 w-4 md:h-6 md:w-6"
                      width="21"
                      height="8"
                      viewBox="0 0 21 8"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M19.952 4.35355C20.1473 4.15829 20.1473 3.84171 19.952 3.64645L16.77 0.464466C16.5747 0.269204 16.2582 0.269204 16.0629 0.464466C15.8676 0.659728 15.8676 0.976311 16.0629 1.17157L18.8913 4L16.0629 6.82843C15.8676 7.02369 15.8676 7.34027 16.0629 7.53553C16.2582 7.7308 16.5747 7.7308 16.77 7.53553L19.952 4.35355ZM0.398438 4L0.398438 4.5L19.5984 4.5L19.5984 4L19.5984 3.5L0.398437 3.5L0.398438 4Z"
                        fill="white"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-full flex-1 hidden md:block">
              {/* Overlay */}
              <div className="absolute hidden bottom-0 left-0 h-[33%] w-full bg-gradient-to-b from-[rgba(0,0,0,0)] to-[rgba(0,0,0,0.6)] md:block"></div>
              <div className="bottom-0 left-0 w-full pr-4 pl-4 md:absolute md:pr-0 md:pl-8">
                <Swiper
                  className="swiper-right-intro"
                  onSwiper={(swiper) => {
                    swiperRightRef.current = swiper;
                  }}
                  slidesPerView={2}
                  spaceBetween={0}
                  loop={true}
                  initialSlide={0}
                  breakpoints={{
                    768: {
                      slidesPerView: 4.4,
                    },
                  }}
                >
                  {home?.development_journey?.list_item?.map(
                    (slide: any, index: number) => (
                      <SwiperSlide
                        key={slide.id}
                        onClick={() => handleSlideClick(index)}
                      >
                        <div className="relative flex h-full w-full cursor-pointer items-center justify-center gap-8 py-7.5">
                          <div className="txt_intro text-5xl font-medium text-white/40 uppercase">
                            {slide.title}
                          </div>
                          <div className="circle-dot absolute top-1/2 right-[-5px] h-[10px] w-[10px] -translate-y-1/2 rounded-full bg-white/40"></div>
                        </div>
                      </SwiperSlide>
                    )
                  )}
                </Swiper>
              </div>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={
              `${process.env.NEXT_PUBLIC_APP_URL}${home?.development_journey?.image?.url}` ||
              "/assets/images/introduce.jpg"
            }
            alt=""
            className="h-auto w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
});
