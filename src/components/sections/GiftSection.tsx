/* eslint-disable @next/next/no-img-element */
"use client";

import type { Swiper as SwiperType } from "swiper";
import React, { useRef } from "react";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

type Props = {
  home: any;
};

export const GiftSection = ({ home }: Props) => {
  const swiperRef = useRef<SwiperType | null>(null);

  const gifts =
    home?.gift?.list_item?.map((item: any) => ({
      id: item?.id,
      image: item?.image?.formats?.small?.url,
      name: item?.name,
      category: item?.category,
      title_cate: item?.title_cate,
      title: item?.title,
    })) || [];

  return (
    <section className="gift-section relative pb-24">
      <div className="container_frame">
        <div
          className="mb-6 text-center text-3xl md:text-5xl leading-[1.3] font-bold text-white uppercase"
          dangerouslySetInnerHTML={{
            __html: home?.gift?.title || "",
          }}
        />

        <div className="mb-6 md:mb-14 text-center text-white">
          Dành tặng riêng cho cư dân Masterise Homes, Quý cư dân vui lòng liên
          hệ Ban Quản Lý Cư Dân để nhận quà.
        </div>

        <div className="swiper gift-swiper relative w-full">
          <Swiper
            modules={[Navigation, Autoplay]}
            slidesPerView={4}
            spaceBetween={44}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            speed={1000}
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
            {gifts.length > 0 &&
              gifts.map((gift: any) => (
                <SwiperSlide key={gift.id} className="swiper-slide">
                  <div className="relative overflow-hidden mb-8 aspect-[3/2] group md:aspect-[293/447] bg-[#EBE7DB]">
                    <img
                      src={gift.image}
                      alt={gift.name}
                      className="h-full w-full object-contain group-hover:scale-140 transition-transform duration-2000 ease-in-out"
                    />
                  </div>
                  <div className="txt_gift">
                    <div className="name mb-3 text-sm md:text-base text-white uppercase">
                      {gift?.title_cate}
                    </div>
                    <div className="text-sm md:text-2xl leading-[1.3] font-medium text-white uppercase">
                      {gift.title}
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
