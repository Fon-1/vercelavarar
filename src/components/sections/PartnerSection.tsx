/* eslint-disable @next/next/no-img-element */
"use client";

import React, { memo } from "react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

type Props = {
  home?: any;
};

export const PartnerSection = memo(({ home }: Props) => {
  return (
    <section id="partner" className="partner-section bg-accent py-16 md:py-24">
      <div className="container_frame">
        <div className="mb-6 text-center text-3xl leading-[1.3] font-bold text-primary uppercase md:text-5xl">
          {home?.partner?.title}
        </div>
      </div>
      <div className="container_frame">
        <div className="swiper partner-swiper">
          <Swiper
            modules={[Autoplay, Pagination]}
            slidesPerView={3}
            spaceBetween={12}
            loop={true}
            autoplay={{
              delay: 4000,
            }}
            breakpoints={{
              768: {
                slidesPerView: 5,
              },
            }}
            className="swiper-wrapper"
          >
            {home?.partner?.list_logo_partner.map((partner: any) => (
              <SwiperSlide key={partner.id} className="swiper-slide">
                <div className="p-4 md:p-11 flex items-center justify-center">
                  {(partner?.logo?.formats?.thumbnail?.url ||
                    partner?.logo?.url) && (
                    <img
                      className="h-15 w-auto object-contain md:h-20"
                      src={
                        partner?.logo?.formats?.thumbnail?.url ||
                        partner?.logo?.url
                      }
                      alt={partner.id}
                    />
                  )}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
});
