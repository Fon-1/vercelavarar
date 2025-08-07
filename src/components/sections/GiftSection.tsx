/* eslint-disable @next/next/no-img-element */
/* eslint-disable tailwindcss/no-custom-classname */
"use client";

import type { Swiper as SwiperType } from 'swiper';
import React, { useRef } from "react";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

export const GiftSection = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  // Sample gift data - replace with your actual gift data
  const gifts = [
    {
      id: 1,
      image: "/wp-content/uploads/2025/07/Rectangle-34624296-1.png",
      name: "cờ ban công",
      category: "quà tặng"
    },
    {
      id: 2,
      image: "/wp-content/uploads/2025/07/Rectangle-34624296-1.png",
      name: "cờ ban công",
      category: "quà tặng"
    },
    {
      id: 3,
      image: "/wp-content/uploads/2025/07/Rectangle-34624296-1.png",
      name: "cờ ban công",
      category: "quà tặng"
    },
    {
      id: 4,
      image: "/wp-content/uploads/2025/07/Rectangle-34624296-1.png",
      name: "cờ ban công",
      category: "quà tặng"
    },
    {
      id: 5,
      image: "/wp-content/uploads/2025/07/Rectangle-34624296-1.png",
      name: "cờ ban công",
      category: "quà tặng"
    },
  ];

  return (
    <section className="gift-section relative pb-24">
      <div className="container_frame">
        <div className="mb-6 md:mb-14 text-center text-3xl md:text-5xl leading-[1.3] font-bold text-white uppercase">
          BỘ QUÀ TẶNG ĐỘC QUYỀN
          <br />
          TỪ MASTERISE GROUP
        </div>
        <div className="swiper gift-swiper relative w-full">
          <Swiper
            modules={[Navigation]}
            slidesPerView={4}
            spaceBetween={44}
            loop={true}
            onSwiper={(swiper: SwiperType) => {
              swiperRef.current = swiper;
            }}
            breakpoints={{
              320: {
                slidesPerView: 1.2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 40,
              },
              1280: {
                slidesPerView: 4,
                spaceBetween: 44,
              },
            }}
            className="swiper-wrapper"
          >
            {gifts.map((gift) => (
              <SwiperSlide key={gift.id} className="swiper-slide">
                <div className="relative mb-8 aspect-[3/2] md:aspect-[293/447] bg-[#EBE7DB]">
                  <img
                    src={gift.image}
                    alt={gift.name}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="txt_gift">
                  <div className="name mb-3 text-sm md:text-base text-white uppercase">
                    {gift.category}
                  </div>
                  <div className="text-sm md:text-2xl leading-[1.3] font-medium text-white uppercase">
                    {gift.name}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};
