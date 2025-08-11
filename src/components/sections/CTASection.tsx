/* eslint-disable @next/next/no-html-link-for-pages */
/* eslint-disable style/multiline-ternary */
/* eslint-disable @next/next/no-img-element */
"use client";

import { usePathname } from "next/navigation";
import React, { memo, useEffect, useState } from "react";
import { Link } from "@/libs/I18nNavigation";

type Props = {
  header?: any;
  locale: string;
};

export const CTASection = memo(({ header, locale }: Props) => {
  const path = usePathname();
  const [currentText] = useState(0);
  const [isScrolledPastBanner, setIsScrolledPastBanner] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  const texts = [header?.cta?.title, header?.cta?.title_2];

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
        <div
          className={`group fixed right-0 bottom-0 z-50 transition-opacity duration-300 ${isFooterVisible ? "opacity-0 pointer-events-none" : "opacity-100"}`}
        >
          {/* 1 */}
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
          {/* 2 */}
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
      ) : (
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
