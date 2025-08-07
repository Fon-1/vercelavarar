/* eslint-disable style/quotes */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable tailwindcss/no-custom-classname */
"use client";

import React, { useState, useEffect } from "react";

export const CTASection = () => {
  const [currentText, setCurrentText] = useState(0);
  const texts = [
    "TÌM HIỂU THÊM VỀ CHIẾN DỊCH 80 ĐẸP LẮM",
    "Đồng hành cùng chiến dịch 80 đẹp lắm"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length);
    }, 2000); // Chuyển đổi mỗi 2 giây

    return () => clearInterval(interval);
  }, [texts.length]);

  return (
    <div className="fixed right-5 bottom-10  z-50">
      <a href="#vr360" className="relative">
        <img
          className="h-[80px] w-auto object-cover"
          src="/assets/images/img-cta.png"
          alt=""
        />
        <div className="absolute right-0 bottom-[8px] w-6/10  font-bold text-white uppercase transition-opacity duration-300">
          {texts[currentText]}
        </div>
      </a>
    </div>
  );
};
