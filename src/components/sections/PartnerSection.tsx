/* eslint-disable @next/next/no-img-element */
/* eslint-disable tailwindcss/no-custom-classname */
// eslint-disable-next-line style/quotes
"use client";

// eslint-disable-next-line style/quotes
import React from "react";
// eslint-disable-next-line style/quotes
import { Pagination } from "swiper/modules";
// eslint-disable-next-line style/quotes
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
// eslint-disable-next-line style/quotes
import "swiper/css";
// eslint-disable-next-line style/quotes
import "swiper/css/pagination";

export const PartnerSection = () => {
  // Partner logos data
  const partnerLogos = [
    {
      // eslint-disable-next-line style/quotes
      src: "/assets/images/nutrient-dark.png",
      // eslint-disable-next-line style/quotes
      alt: "Partner 1",
    },
    {
      // eslint-disable-next-line style/quotes
      src: "/assets/images/nutrient-dark.png",
      // eslint-disable-next-line style/quotes
      alt: "Partner 2",
    },
    {
      // eslint-disable-next-line style/quotes
      src: "/assets/images/nutrient-dark.png",
      // eslint-disable-next-line style/quotes
      alt: "Partner 3",
    },
    {
      // eslint-disable-next-line style/quotes
      src: "/assets/images/nutrient-dark.png",
      // eslint-disable-next-line style/quotes
      alt: "Partner 4",
    },
    {
      // eslint-disable-next-line style/quotes
      src: "/assets/images/nutrient-dark.png",
      // eslint-disable-next-line style/quotes
      alt: "Partner 5",
    },
    {
      // eslint-disable-next-line style/quotes
      src: "/assets/images/nutrient-dark.png",
      // eslint-disable-next-line style/quotes
      alt: "Partner 6",
    },
    {
      // eslint-disable-next-line style/quotes
      src: "/assets/images/nutrient-dark.png",
      // eslint-disable-next-line style/quotes
      alt: "Partner 7",
    },
    {
      // eslint-disable-next-line style/quotes
      src: "/assets/images/sevalla-dark.png",
      // eslint-disable-next-line style/quotes
      alt: "Partner 8",
    },
  ];

  return (
    <section id="partner" className="partner-section bg-accent py-16 md:py-24">
      <div className="container_frame">
        <div className="mb-6 text-center text-3xl leading-[1.3] font-bold text-primary uppercase md:text-5xl">
          Đối tác
        </div>
      </div>
      <div className="container_frame">
        <div className="swiper partner-swiper">
          <Swiper
            modules={[Pagination]}
            slidesPerView={3}
            spaceBetween={12}
            loop={true}
            breakpoints={{
              768: {
                slidesPerView: 5,
              },
            }}
            className="swiper-wrapper"
          >
            {partnerLogos.map((partner, index) => (
              <SwiperSlide key={index} className="swiper-slide">
                <div className="p-4 md:p-11">
                  <img
                    className="h-15 w-auto object-contain md:h-20"
                    src={partner.src}
                    alt={partner.alt}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};
