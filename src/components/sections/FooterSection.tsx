/* eslint-disable tailwindcss/no-custom-classname */
/* eslint-disable style/quotes */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable tailwindcss/no-custom-classNamename */
"use client";

import React from "react";

export const FooterSection = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-primary pt-16 md:pt-24 relative">
      <div className="container_frame">
        <div className="flex w-full flex-col justify-between md:flex-row">
          <div className="w-full md:w-max">
            <img
              className="mx-auto mb-6 h-20 w-auto object-contain md:mx-0 md:mb-0 md:h-34"
              src="/assets/images/img-logo.jpg"
              alt=""
            />
          </div>
          <div className="w-full md:w-[28%]">
            <div className="mb-6 text-xl font-medium text-white uppercase">
              Trụ sở chính TP. Hà Nội
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <div className="font-mediumm text-base text-white uppercase">
                  ĐỊA CHỈ
                </div>
                <div className="leading-[1.42] text-white">
                  Mặt tiền đường Liên Phường thuộc The Global City, Đường Đỗ
                  Xuân Hợp, Phường An Phú, Quận 2, TP. Thủ Đức, TP. Hồ Chí Minh
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <div className="font-mediumm text-base text-white uppercase">
                  hotline
                </div>
                <div className="leading-[1.42] text-white">
                  Hotline: 1900 232391
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <div className="font-mediumm text-base text-white uppercase">
                  liên hệ
                </div>
                <div className="leading-[1.42] text-white">
                  Hotline: 1900 232391
                </div>
              </div>
            </div>
          </div>
          <div className="w-full md:w-[28%]">
            <div className="mb-6 text-xl font-medium text-white uppercase">
              Trụ sở chính TP. Hà Nội
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <div className="font-mediumm text-base text-white uppercase">
                  ĐỊA CHỈ
                </div>
                <div className="leading-[1.42] text-white">
                  Mặt tiền đường Liên Phường thuộc The Global City, Đường Đỗ
                  Xuân Hợp, Phường An Phú, Quận 2, TP. Thủ Đức, TP. Hồ Chí Minh
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <div className="font-mediumm text-base text-white uppercase">
                  hotline
                </div>
                <div className="leading-[1.42] text-white">
                  Hotline: 1900 232391
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <div className="font-mediumm text-base text-white uppercase">
                  liên hệ
                </div>
                <div className="leading-[1.42] text-white">
                  Hotline: 1900 232391
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 py-4 md:mt-20 md:py-7.5">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row md:gap-0">
            <div className="text-center text-xs text-white/70 md:text-left">
              Copyright © 2025 Masterise Group. All rights reserved.
            </div>
            <div className="flex gap-3">
              <div className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[2px] border border-white/20 transition-all duration-300 hover:bg-white/20 md:h-11 md:w-11">
                <img
                  className="h-3 w-3 object-contain md:h-4 md:w-4"
                  src="/wp-content/uploads/2025/07/facebook.png"
                  alt=""
                />
              </div>
              <div className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[2px] border border-white/20 transition-all duration-300 hover:bg-white/20 md:h-11 md:w-11">
                <img
                  className="h-3 w-3 object-contain md:h-4 md:w-4"
                  src="/wp-content/uploads/2025/07/facebook.png"
                  alt=""
                />
              </div>
              <div className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[2px] border border-white/20 transition-all duration-300 hover:bg-white/20 md:h-11 md:w-11">
                <img
                  className="h-3 w-3 object-contain md:h-4 md:w-4"
                  src="/wp-content/uploads/2025/07/facebook.png"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <img
        src="/assets/images/pattern-footer.png"
        alt=""
        className="pointer-events-none absolute bottom-0 left-0 z-2 h-auto w-[30%]  object-contain"
      />
      <img
        className="w-[26%] max-w-[360px] z-3 absolute top-0 right-0 h-auto"
        src="/assets/images/img-header-2.png"
        alt=""
      />
    </footer>
  );
};
