/* eslint-disable style/quotes */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable tailwindcss/no-custom-classname */
"use client";

import React, { useState, useEffect } from "react";

export const CTASection = () => {
  const [currentText, setCurrentText] = useState(0);
  const [isScrolledPastBanner, setIsScrolledPastBanner] = useState(false);
  const texts = [
    "TÌM HIỂU THÊM VỀ CHIẾN DỊCH 80 ĐẸP LẮM",
    "Đồng hành cùng chiến dịch 80 đẹp lắm",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length);
    }, 2000); // Chuyển đổi mỗi 2 giây

    return () => clearInterval(interval);
  }, [texts.length]);

  useEffect(() => {
    const handleScroll = () => {
      // Giả sử banner có chiều cao khoảng 100vh (viewport height)
      // Bạn có thể điều chỉnh giá trị này tùy theo chiều cao thực tế của banner
      const bannerHeight = window.innerHeight;
      const scrollPosition = window.scrollY;
      
      setIsScrolledPastBanner(scrollPosition > bannerHeight);
    };

    window.addEventListener('scroll', handleScroll);
    
    // Kiểm tra vị trí scroll ban đầu
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="group fixed right-5   bottom-10 z-50">
      {/* 1 */}
      <a href="#vr360" className={`relative z-2 transition-opacity duration-300 group-hover:opacity-100 max-md:opacity-0 ${isScrolledPastBanner ? 'opacity-0' : 'opacity-100'}`}>
        <img
          className="h-[80px] w-auto object-cover"
          src="/assets/images/img-cta.png"
          alt=""
        />
        <div className="absolute right-0 bottom-[8px] w-6/10  font-bold text-white uppercase transition-opacity duration-300">
          {texts[currentText]}
        </div>
      </a>
      {/* 2 */}
      <a href="#vr360" className="absolute right-0 bottom-0 block w-max">
        <img
          className="ml-auto h-[56px] w-auto object-cover"
          src="/assets/images/img-cta-2.png"
          alt=""
        />
        <div className="absolute top-0 right-0 left-0 flex h-full w-full items-center justify-center gap-2 px-3 py-2   font-bold text-white uppercase transition-opacity duration-300">
          <img src="/assets/images/img-star.png" alt="" className="h-10 w-10 object-contain" />
          <div>
            A80
            <br/>
            đẹp lắm
          </div>
        </div>
      </a>
    </div>
  );
};
