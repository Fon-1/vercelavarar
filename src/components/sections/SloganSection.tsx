/* eslint-disable @next/next/no-img-element */
// eslint-disable-next-line style/quotes
import React from "react";

export const SloganSection = () => {
  return (
    // eslint-disable-next-line tailwindcss/no-custom-classname
    <section id="slogan" className="slogan-section relative bg-accent pt-16 md:pt-30">
      <img src="/assets/images/pattern-story.png" alt="" className="pointer-events-none absolute top-0 left-1/2 z-20 h-auto w-[45%] -translate-x-1/2 object-contain" />
      <div className="container_frame relative">
        <div className="mx-auto mb-6 text-center text-3xl leading-[1.3] font-bold text-primary uppercase md:text-5xl">
          Masterise Group
        </div>
        <div className="mx-auto grid w-full grid-cols-2 gap-5 md:w-6/10 md:gap-10">
          <div className=" border-r border-primary/20 pr-5 text-right text-sm leading-[1.3] text-primary uppercase md:pr-10 md:text-3xl">
            Sẵn sàng đón nhận
            <br />
            nhiệm vụ mới
            <br />
            từ Quốc Gia
          </div>
          <div className="pt-4 text-sm leading-[1.3] text-primary uppercase md:text-3xl">
            Đồng hành
            <br />
            cùng Việt Nam
            <br />
            trong kỷ nguyên
            <br />
            vươn mình
          </div>
        </div>
      </div>
      <img
        className="mt-4 h-auto w-full md:mt-[-30px]"
        src="/assets/images/img-slogan.png"
        alt=""
      />
    </section>
  );
};
