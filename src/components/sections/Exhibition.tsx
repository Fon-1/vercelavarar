/* eslint-disable @next/next/no-img-element */
/* eslint-disable perfectionist/sort-imports */
"use client";

import { useRef } from "react";

import type { Swiper as SwiperType } from "swiper";
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

type Props = {
  home: any;
};

export const ExhibitionSection = ({ home }: Props) => {
  const swiperRef = useRef<SwiperType | null>(null);

  const updateActiveClasses = (swiper: SwiperType) => {
    // Custom logic for updating active classes
    // You can implement your specific updateActiveClasses logic here
    console.log("Active slide:", swiper.activeIndex);
  };

  // Tự động nhân đôi slides nếu số lượng ít hơn 4 để đảm bảo loop hoạt động tốt
  const getSlides = () => {
    const originalSlides = home?.exhibition?.list_exhibition || [];

    if (originalSlides.length === 0) {
      return [];
    }

    // Nếu có ít hơn 4 slides, nhân đôi để đảm bảo loop hoạt động
    if (originalSlides.length < 4) {
      const duplicatedSlides = [...originalSlides, ...originalSlides];
      // Nếu vẫn ít hơn 4 sau khi nhân đôi, tiếp tục nhân
      if (duplicatedSlides.length < 4) {
        return [...duplicatedSlides, ...originalSlides];
      }
      return duplicatedSlides;
    }

    return originalSlides;
  };

  const slides = getSlides();

  return (
    <section className="exhibition-section pb-24">
      <div className="container_frame !mb-8">
        <div className="flex justify-between gap-6 md:gap-0 md:items-end flex-col md:flex-row">
          <div
            className="text-white text-3xl font-bold uppercase text-center md:text-left"
            dangerouslySetInnerHTML={{
              __html: home?.exhibition?.title,
            }}
          />

          <div className="w-full md:w-4/10 text-justify md:text-left text-white text-sm leading-[1.42]">
            {home?.exhibition?.description}
          </div>
        </div>
      </div>

      <div className="relative">
        <Swiper
          modules={[Autoplay, EffectCoverflow, Pagination, Navigation]}
          className="w-full ecosystem-swiper"
          effect="coverflow"
          autoplay={{
            delay: 4000,
          }}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView="auto"
          spaceBetween={0}
          loop={true}
          speed={600}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 80,
            modifier: 3,
            slideShadows: false,
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onInit={(swiper) => {
            updateActiveClasses(swiper);
          }}
          onSlideChange={(swiper) => {
            updateActiveClasses(swiper);
          }}
          onTransitionEnd={(swiper) => {
            updateActiveClasses(swiper);
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
              centeredSlides: false,
              effect: "slide",
              spaceBetween: 16,
              pagination: {
                enabled: false,
              },
            },
            768: {
              slidesPerView: 1,
              centeredSlides: false,
              effect: "slide",
              spaceBetween: 20,
              pagination: {
                enabled: false,
              },
            },
            1024: {
              slidesPerView: 1.5,
              centeredSlides: true,
              effect: "coverflow",
              spaceBetween: 160,
              pagination: {
                enabled: true,
              },
            },
          }}
        >
          {slides.map((slide: any, index: number) => (
            <SwiperSlide key={`${slide.id}-${index}`}>
              <div className="aspect-[754/460] mb-6">
                <img
                  className="w-full h-full object-cover"
                  src={slide.image.formats.large.url}
                  alt=""
                />
              </div>
              {/* <div className="text-2xl text-white font-medium uppercase text-center">
                {slide.title}
              </div> */}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};
