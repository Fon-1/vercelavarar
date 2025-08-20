/* eslint-disable @next/next/no-html-link-for-pages */
/* eslint-disable style/multiline-ternary */
/* eslint-disable @next/next/no-img-element */
"use client";

import { usePathname } from "next/navigation";
import React, { memo, useEffect, useState } from "react";
import { Autoplay, EffectFade } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "@/libs/I18nNavigation";
import "swiper/css";
import "swiper/css/effect-fade";

type Props = {
  header?: any;
  locale: string;
  cta: any;
};

export const CTASection = memo(({ header, locale, cta }: Props) => {
  const path = usePathname();
  const [currentText] = useState(0);
  const [isScrolledPastBanner, setIsScrolledPastBanner] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const [isCtaVisible, setIsCtaVisible] = useState(true);

  const texts = [header?.cta?.title, header?.cta?.title_2];

  const handleToggleCta = () => {
    setIsCtaVisible(!isCtaVisible);
  };

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setCurrentText((prev) => (prev + 1) % texts.length);
  //   }, 2000); // Chuyển đổi mỗi 2 giây

  //   return () => clearInterval(interval);
  // }, [texts.length]);

  useEffect(() => {
    const handleScroll = () => {
      // Giả sử banner có chiều cao khoảng 100vh (viewport height)
      // Bạn có thể điều chỉnh giá trị này tùy theo chiều cao thực tế của banner
      const bannerHeight = window.innerHeight;
      const scrollPosition = window.scrollY;

      setIsScrolledPastBanner(scrollPosition > bannerHeight);

      // Kiểm tra xem footer có đang visible không
      const footer = document.getElementById("footer");
      if (footer) {
        const footerRect = footer.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        // Footer được coi là visible khi nó xuất hiện trong viewport
        // Có thể điều chỉnh threshold này (ví dụ: footerRect.top < windowHeight * 0.8)
        setIsFooterVisible(footerRect.top < windowHeight);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Kiểm tra vị trí scroll ban đầu
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {path === "/" || path === "/en" ? (
        // {/* 1 */} - Hiển thị cho trang chủ
        <div
          className={`group fixed right-0 bottom-0 z-50 transition-opacity duration-300 ${isFooterVisible ? "opacity-0 pointer-events-none" : "opacity-100"}`}
        >
          <Link
            locale={locale}
            href="/cungvietnamkientaotuonglaibenvung"
            className={`relative z-2 transition-opacity duration-300 group-hover:opacity-100 max-md:opacity-0 ${isScrolledPastBanner ? "opacity-0" : "opacity-100"}`}
          >
            <img
              className="h-[80px] w-auto object-cover opacity-0 md:opacity-100"
              src="/assets/images/img-cta.png"
              alt=""
            />

            <div className="absolute right-0 bottom-[8px] w-6/10  font-bold text-white uppercase transition-opacity duration-300">
              {texts[currentText]}
            </div>
          </Link>
          <Link
            locale={locale}
            href="/cungvietnamkientaotuonglaibenvung"
            className="absolute right-0 bottom-0 block w-max"
          >
            <img
              className="ml-auto h-[56px] w-auto object-cover"
              src="/assets/images/img-cta-2.png"
              alt=""
            />
            <div className="absolute top-0 right-0 left-0 flex h-full w-full items-center justify-center gap-2 px-2 py-2   font-bold text-white uppercase transition-opacity duration-300">
              <img
                src="/assets/images/img-star.png"
                alt=""
                className="h-7 w-7 object-contain"
              />
              <div
                className="text-[9px]"
                dangerouslySetInnerHTML={{
                  __html: header?.cta?.short_title || "",
                }}
              />
            </div>
          </Link>
        </div>
      ) : path === "/cungvietnamkientaotuonglaibenvung" ||
        path === "/en/cungvietnamkientaotuonglaibenvung" ? (
        // 2 - Hiển thị cho trang /cungvietnamkientaotuonglaibenvung
        <div
          className={`${isCtaVisible ? "py-3 pr-5 md:pr-15 pl-[80px] md:pl-[130px]" : "p-2 "} flex gap-4 md:gap-8 items-center fixed right-5 cursor-pointer bottom-14 z-50`}
          style={{
            backgroundImage: "url('/assets/images/bg-cta-1.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* avatar */}
          {isCtaVisible && (
            <div className="absolute bottom-0 left-0 md:h-30 h-21  md:w-30 w-21">
              <Swiper
                modules={[Autoplay, EffectFade]}
                effect="fade"
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                }}
                loop={true}
                className="h-full w-full"
              >
                {cta?.image?.map((item: any) => (
                  <SwiperSlide key={item.id}>
                    <img
                      src={item.url}
                      alt={item.alt}
                      className="h-30 w-30 object-cover"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          )}

          {/* content */}
          {isCtaVisible && (
            <div className="">
              <div className="flex mx-auto text-white  mb-1 md:mb-3 items-center gap-2 text-[8px] md:text-xl font-bold leading-[1.3] uppercase">
                {cta?.title}
                <img
                  className="w-3 h-3"
                  src="/assets/images/img-star-1.png"
                  alt=""
                />
                {cta?.subtitle}
              </div>
              <div className="text-white text-[8px] line-clamp-3 md:text-xs w-42 md:w-90">
                {cta?.description}
              </div>
            </div>
          )}
          {/* button create avatar */}

          <Link
            href="/avatar-generator"
            className="text-xs px-2 md:px-4 py-1.5 md:py-2.5 font-bold text-primary bg-white rounded-[2px] cursor-pointer hover:bg-primary hover:text-white transition-all duration-300"
          >
            {cta?.link}
          </Link>

          {/* button close */}
          <div
            onClick={handleToggleCta}
            className={`md:w-6 md:h-6 w-4 h-4 bg-white/10 backdrop-blur-[4px] flex items-center justify-center border border-white/10 rounded-[4px] ${isCtaVisible ? "absolute top-1 md:top-1 right-1 md:right-4" : "relative"} cursor-pointer hover:bg-white/20 transition-all duration-200`}
          >
            <svg
              className="w-1 h-1 md:w-2 md:h-2"
              width="9"
              height="8"
              viewBox="0 0 9 8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8.29036 0.500043L0.707031 7.5M8.29036 7.49996L0.707031 0.5"
                stroke="white"
                stroke-width="0.665"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>
      ) : (
        // {/* 3 */} - Hiển thị cho các trang còn lại
        <a
          href="/"
          className={`fixed right-5 cursor-pointer bottom-14 z-50 transition-opacity duration-300 ${isFooterVisible ? "opacity-0 pointer-events-none" : "opacity-100"}`}
        >
          <div className="h-18 w-18 rounded-full bg-primary flex items-center justify-center">
            <img
              className="h-10 w-10 object-contain"
              src="/assets/images/img-cta-logo.png"
              alt=""
            />
          </div>
        </a>
      )}
    </>
  );
});
