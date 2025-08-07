/* eslint-disable style/quotes */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable tailwindcss/no-custom-classname */
"use client";

import type { Swiper as SwiperType } from 'swiper';
import React, { useRef } from "react";
import { EffectFade, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

export const BannerSection = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  // Sample images - replace with your actual image data
  const bannerImages = [
    {
      url: "/assets/images/img-example.jpg",
      alt: "Masteri Trinity Square - Image 1",
    },
    {
      url: "/assets/images/nextjs-boilerplate-sign-in.png",
      alt: "Masteri Trinity Square - Image 2",
    },
    {
      url: "/assets/images/nextjs-starter-banner.png",
      alt: "Masteri Trinity Square - Image 3",
    },
  ];

  return (
    <section className="banner-section relative  w-full overflow-hidden bg-black">
      {/* Background image slider using Swiper */}
      <div className="swiper banner-swiper w-full">
        <Swiper
          modules={[EffectFade, Navigation, Pagination]}
          effect="fade"
          fadeEffect={{
            crossFade: true,
          }}
          speed={1500}
          loop={true}
          pagination={{
            el: ".banner-pagination",
            clickable: true,
          }}
          onSwiper={(swiper: SwiperType) => {
            swiperRef.current = swiper;
          }}
          className="swiper-wrapper"
        >
          {bannerImages.map(image => (
            <SwiperSlide key={image.url} className="swiper-slide">
              <div className=" banner-slide  w-full">
                <img
                  src={image.url}
                  alt={image.alt}
                  className="h-screen w-full object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      {/* Navigation */}
      <div
        className="top-1/2 left-0 z-10 z-100 flex w-full -translate-y-1/2 justify-between gap-3 px-6 md:absolute hidden md:flex"
      >
        <div
          // eslint-disable-next-line tailwindcss/classnames-order
          className="w-10 md:w-16 h-10 md:h-16  border border-white/20 flex items-center justify-center banner-prev-btn backdrop-blur-[4px] bg-[rgba(49,36,18,0.1)] cursor-pointer hover:bg-[rgba(69,95,74,0.1)] transition-colors"
          tabIndex={0}
          role="button"
          aria-label="Previous slide"
          onClick={() => swiperRef.current?.slidePrev()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              swiperRef.current?.slidePrev();
            }
          }}
        >
          <svg
            // eslint-disable-next-line tailwindcss/classnames-order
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
          // eslint-disable-next-line tailwindcss/classnames-order
          className="w-10 md:w-16 h-10 md:h-16  border border-white/20 flex items-center justify-center banner-next-btn backdrop-blur-[4px] bg-[rgba(49,36,18,0.1)] cursor-pointer hover:bg-[rgba(69,95,74,0.1)] transition-colors"
          tabIndex={0}
          role="button"
          aria-label="Next slide"
          onClick={() => swiperRef.current?.slideNext()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              swiperRef.current?.slideNext();
            }
          }}
        >
          <svg
            // eslint-disable-next-line tailwindcss/classnames-order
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

      {/* Title container */}
      <div className="absolute top-1/2  left-1/2 z-10 flex w-8/10 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-8 text-center md:w-full">
        <img
          src="/assets/images/img-logo.png"
          alt=""
          className="h-auto w-20 md:w-30"
        />
        <p className=" text-3xl leading-[1.2] font-medium text-white  uppercase md:text-5xl">
          Kiến tạo tương lai bền vững
        </p>
      </div>

      {/* Overlay */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-2 h-1/5 w-full bg-[linear-gradient(0deg,_rgba(0,0,0,0.6)_0%,_rgba(0,0,0,0)_100%)]"></div>
      <div className="pointer-events-none absolute top-0 left-0 z-2 h-1/5 w-full rotate-180 bg-[linear-gradient(0deg,_rgba(0,0,0,0.6)_0%,_rgba(0,0,0,0)_100%)] opacity-70"></div>
      <div className="pointer-events-none absolute inset-0 z-2 h-full w-full bg-black/20"></div>

      {/* Scroll indicator */}
      <div className="absolute bottom-0 left-1/2 z-2 flex -translate-x-1/2 flex-col items-center gap-2.5">
        <p className="tracking-[2.8px] text-white">Scroll Down</p>
        <div className="h-8 w-px border-l border-white"></div>
      </div>
    </section>
  );
};
