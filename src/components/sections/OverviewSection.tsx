/* eslint-disable react-dom/no-missing-button-type */
"use client";

/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";

const swiperData = [
  {
    id: "01",
    title: "MASTERSHIP",
    image: "/assets/images/img-example.jpg",
    subtitle: "Mỗi công trình là một chuẩn mực chất lượng được làm chủ đến từng chi tiết.",
    description: "Chúng tôi không chỉ xây dựng để hoàn thành mà để vượt mong đợi. Từ thiết kế, thi công đến vận hành, mọi thứ đều phản ánh cam kết của MAG về sự tinh tế và chất lượng.",
  },
  {
    id: "02",
    title: "MASTERSHIP",
    image: "/wp-content/uploads/2025/07/Frame-1984078415.png",
    subtitle: "Mỗi công trình là một chuẩn mực chất lượng được làm chủ đến từng chi tiết.",
    description: "Chúng tôi không chỉ xây dựng để hoàn thành mà để vượt mong đợi. Từ thiết kế, thi công đến vận hành, mọi thứ đều phản ánh cam kết của MAG về sự tinh tế và chất lượng.",
  },
  {
    id: "03",
    title: "MASTERSHIP",
    image: "/wp-content/uploads/2025/07/Frame-1984078415.png",
    subtitle: "Mỗi công trình là một chuẩn mực chất lượng được làm chủ đến từng chi tiết.",
    description: "Chúng tôi không chỉ xây dựng để hoàn thành mà để vượt mong đợi. Từ thiết kế, thi công đến vận hành, mọi thứ đều phản ánh cam kết của MAG về sự tinh tế và chất lượng.",
  },
  {
    id: "04",
    title: "MASTERSHIP",
    image: "/wp-content/uploads/2025/07/Frame-1984078415.png",
    subtitle: "Mỗi công trình là một chuẩn mực chất lượng được làm chủ đến từng chi tiết.",
    description: "Chúng tôi không chỉ xây dựng để hoàn thành mà để vượt mong đợi. Từ thiết kế, thi công đến vận hành, mọi thứ đều phản ánh cam kết của MAG về sự tinh tế và chất lượng.",
  },
  {
    id: "05",
    title: "MASTERSHIP",
    image: "/wp-content/uploads/2025/07/Frame-1984078415.png",
    subtitle: "Mỗi công trình là một chuẩn mực chất lượng được làm chủ đến từng chi tiết.",
    description: "Chúng tôi không chỉ xây dựng để hoàn thành mà để vượt mong đợi. Từ thiết kế, thi công đến vận hành, mọi thứ đều phản ánh cam kết của MAG về sự tinh tế và chất lượng.",
  },
];

export const OverviewSection = () => {
  const [visibleSlides, setVisibleSlides] = useState<Record<string, boolean>>({});

  const handleToggleVisibility = (slideId: string) => {
    setVisibleSlides(prev => ({
      ...prev,
      [slideId]: !prev[slideId]
    }));
  };

  const handleSlideClick = (slideId: string) => {
    // Chỉ ẩn các phần tử nếu chúng đang hiển thị
    if (visibleSlides[slideId]) {
      setVisibleSlides(prev => ({
        ...prev,
        [slideId]: false
      }));
    }
  };

  return (
    // eslint-disable-next-line tailwindcss/no-custom-classname
    <section id="overview" className="overview-section bg-[#876C47] py-16 md:py-24">
      {/* Overview section content will go here */}
      <div className="container_frame relative">
        <img src="/assets/images/pattern-story.png" alt="" className="pointer-events-none absolute top-0 left-1/2 z-20 h-auto w-[50%] -translate-x-1/2 object-contain" />
        <div className="grid grid-cols-1 gap-6 px-0 md:grid-cols-2 md:gap-40 md:px-24">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-6">
              <div className="text-center text-3xl leading-[1.3] font-bold text-white uppercase md:text-5xl">
                Tầm nhìn
              </div>
              <article className="text-justify leading-[1.42] text-white md:text-center">
                Masterise Group hướng đến trở thành tập đoàn tiên phong kiến tạo
                hệ sinh thái đô thị toàn diện, góp phần nâng tầm chất lượng sống
                và tạo nên những chuẩn mực sống mới tại Việt Nam và khu vực. Với
                tư duy đổi mới và tầm nhìn toàn cầu, chúng tôi không ngừng mở
                rộng giới hạn để mỗi công trình không chỉ là nơi ở, mà còn là
                không gian sống bền vững, đáng mơ ước.
              </article>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-6">
              <div className="text-center text-3xl leading-[1.3] font-bold text-white uppercase md:text-5xl">
                Tầm nhìn
              </div>
              <article className="text-justify leading-[1.42] text-white md:text-center">
                Masterise Group hướng đến trở thành tập đoàn tiên phong kiến tạo
                hệ sinh thái đô thị toàn diện, góp phần nâng tầm chất lượng sống
                và tạo nên những chuẩn mực sống mới tại Việt Nam và khu vực. Với
                tư duy đổi mới và tầm nhìn toàn cầu, chúng tôi không ngừng mở
                rộng giới hạn để mỗi công trình không chỉ là nơi ở, mà còn là
                không gian sống bền vững, đáng mơ ước.
              </article>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-10 md:pt-20">
        <div className="mb-3 text-center text-lg leading-[1.3] text-white uppercase md:text-2xl">
          NĂNG LỰC QUỐC TẾ ĐƯỢC KHẲNG ĐỊNH QUA
        </div>

        <div className="mb-6 text-center text-3xl leading-[1.3] font-bold text-white uppercase md:mb-13 md:text-5xl">
          5 GIÁ TRỊ CHỦ LỰC
        </div>

        <div className="p-left-section">
          <Swiper
            slidesPerView={1.2}
            spaceBetween={20}
            loop={true}
            breakpoints={{
              768: {
                slidesPerView: 3.2,
              },
            }}
            // eslint-disable-next-line tailwindcss/no-custom-classname
            className="overview-swiper w-full"
          >
            {swiperData.map((item) => (
              <SwiperSlide key={item.id}>
                <div 
                  className="group relative aspect-[4/5] cursor-pointer"
                  onClick={() => handleSlideClick(item.id)}
                >
                  <img
                    src={item.image}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                  {/* Overlay */}
                  <div className="pointer-events-none absolute bottom-0 left-0 z-1 h-[43%] w-full bg-[linear-gradient(0deg,_rgba(0,0,0,0.7)_0%,_rgba(0,0,0,0)_100%)]"></div>
                  <div className="absolute top-4 left-4 z-1">
                    <div className=" mb-8 text-5xl text-white/30 md:top-8 md:left-8 md:text-7xl">
                      {item.id}
                    </div>
                    {/* 1 */}
                    <div className={`mb-2.5 text-lg leading-[1.5] font-bold text-white transition-opacity duration-500 ${visibleSlides[item.id] ? 'opacity-100' : 'opacity-0'}`}>
                      {item.subtitle}
                    </div>
                    {/* 2 */}
                    <div className={`leading-[1.5] text-white/80 transition-opacity duration-500 ${visibleSlides[item.id] ? 'opacity-100' : 'opacity-0'}`}>
                      {item.description}
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 z-1 w-full px-4 pb-4 text-lg text-white uppercase md:px-8 md:pb-8 md:text-2xl">
                    {item.title}
                  </div>
                  {/* 3 */}
                  <div className={`absolute inset-0 bg-primary/90 transition-opacity duration-500 ${visibleSlides[item.id] ? 'opacity-100' : 'opacity-0'}`}></div>
                  {/* 4 */}
                  <button
                    className={`absolute top-1/2 left-1/2 z-10 flex h-18 w-18 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/20 transition-opacity duration-300 ${visibleSlides[item.id] ? 'opacity-0' : 'opacity-0 group-hover:opacity-100'}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleVisibility(item.id);
                    }}
                    aria-label="Toggle visibility"
                  >
                    <div className="flex h-15 w-15 cursor-pointer items-center justify-center rounded-full bg-primary">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M7.75 1C7.75 0.585786 7.41421 0.25 7 0.25C6.58579 0.25 6.25 0.585786 6.25 1V6.25H1C0.585786 6.25 0.25 6.58579 0.25 7C0.25 7.41421 0.585786 7.75 1 7.75H6.25V13C6.25 13.4142 6.58579 13.75 7 13.75C7.41421 13.75 7.75 13.4142 7.75 13V7.75H13C13.4142 7.75 13.75 7.41421 13.75 7C13.75 6.58579 13.4142 6.25 13 6.25H7.75V1Z"
                          fill="white"
                        />
                      </svg>
                    </div>
                  </button>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};
