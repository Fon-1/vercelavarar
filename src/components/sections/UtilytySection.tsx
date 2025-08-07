"use client";

/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";

export const UtilytySection = () => {
  const [visibleSlides, setVisibleSlides] = useState<Record<string, boolean>>(
    {}
  );

  const handleToggleVisibility = (slideId: string) => {
    setVisibleSlides((prev) => ({
      ...prev,
      [slideId]: !prev[slideId],
    }));
  };

  const handleSlideClick = (slideId: string) => {
    // Chỉ ẩn các phần tử nếu chúng đang hiển thị
    if (visibleSlides[slideId]) {
      setVisibleSlides((prev) => ({
        ...prev,
        [slideId]: false,
      }));
    }
  };

  const utilitySlides = [
    {
      id: "1",
      image: "/assets/images/img-example.jpg",
      title: "Masterise Homes",
      subtitle: "Bất động sản hàng hiệu đẳng cấp quốc tế",
      description:
        "Sở hữu danh mục bất động sản hàng hiệu lớn nhất Đông Nam Á, Masterise Homes khẳng định năng lực quốc tế thông qua hợp tác chiến lược với bậc thầy nghệ thuật Haute Couture ELIE SAAB và Marriott",
    },
    {
      id: "2",
      image: "/assets/images/img-example.jpg",
      title: "Masterise Hospitality",
      subtitle: "Dịch vụ khách sạn và nghỉ dưỡng cao cấp",
      description:
        "Mang đến những trải nghiệm nghỉ dưỡng đẳng cấp quốc tế với các thương hiệu khách sạn uy tín, tạo nên những kỷ niệm đáng nhớ cho mọi du khách",
    },
    {
      id: "3",
      image: "/assets/images/img-example.jpg",
      title: "Masterise Healthcare",
      subtitle: "Hệ thống chăm sóc sức khỏe toàn diện",
      description:
        "Cung cấp dịch vụ y tế chất lượng cao với công nghệ hiện đại và đội ngũ chuyên gia giàu kinh nghiệm, đảm bảo sức khỏe tốt nhất cho cộng đồng",
    },
  ];

  return (
    // eslint-disable-next-line tailwindcss/no-custom-classname
    <section id="util" className="utility-section bg-accent pt-16 md:pt-24">
      {/* Utility section content will go here */}
 
      <div className="container_frame !mb-14 relative">
        <img src="/assets/images/pattern-story.png" alt="" className="pointer-events-none absolute top-0 left-1/2 z-20 h-auto w-[45%] -translate-x-1/2 object-contain" />
        <div className="flex flex-col justify-between md:flex-row md:items-end">
          <div className="mb-6 text-center text-3xl leading-[1.3] font-bold text-primary uppercase md:mb-0 md:text-left md:text-5xl">
            Các lĩnh vực
            <br />
            hoạt động
          </div>

          <div className="w-full text-justify leading-[1.42] text-primary md:w-[32%] md:text-left">
            Với mong muốn đem đến cho người dùng những sản phẩm - dịch vụ theo
            tiêu chuẩn quốc tế tốt nhất ở mọi phân khúc và những trải nghiệm
            sống xứng tầm nhất, ở bất cứ lĩnh vực nào Masterise Group cũng chứng
            tỏ vai trò tiên phong kiến tạo, dẫn dắt sự thay đổi xu hướng thị
            trường.
          </div>
        </div>
      </div>

      <div className="">
        <Swiper
          // eslint-disable-next-line tailwindcss/no-custom-classname
          className="utility-swiper"
          slidesPerView={1.2}
          spaceBetween={16}
          loop={true}
          modules={[Navigation]}
          navigation={{
            nextEl: ".utility-next-btn",
            prevEl: ".utility-prev-btn",
          }}
          breakpoints={{
            768: {
              slidesPerView: 3,
            },
          }}
        >
          {utilitySlides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div
                className="group relative aspect-[469/560] cursor-pointer"
                onClick={() => handleSlideClick(slide.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    handleSlideClick(slide.id);
                  }
                }}
                role="button"
                tabIndex={0}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="h-full w-full object-cover"
                />
                {/* Overlay gradient */}
                <div className="pointer-events-none absolute bottom-0 left-0 z-1 h-[43%] w-full bg-[linear-gradient(0deg,_rgba(0,0,0,0.7)_0%,_rgba(0,0,0,0)_100%)]"></div>
                {/* Content overlay - hiển thị khi click */}
                <div className="absolute top-4 left-0 z-1 w-full p-8">
                  {/* Description */}
                  <div
                    className={`mb-8 leading-[1.5] text-white/80 transition-opacity duration-500 ${visibleSlides[slide.id] ? "opacity-100" : "opacity-0"}`}
                  >
                    {slide.description}
                  </div>
                  <div className={`flex h-11 w-max items-center gap-2.5 border border-[rgba(238,246,231,0.2)] px-5 text-sm text-white uppercase backdrop-blur-[24px] ${visibleSlides[slide.id] ? 'opacity-100' : 'opacity-0'}`}>
                    xem chi tiết
                    <svg
                      width="20"
                      height="8"
                      viewBox="0 0 20 8"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M19.5536 4.35355C19.7488 4.15829 19.7488 3.84171 19.5536 3.64645L16.3716 0.464466C16.1763 0.269204 15.8597 0.269204 15.6645 0.464466C15.4692 0.659728 15.4692 0.976311 15.6645 1.17157L18.4929 4L15.6645 6.82843C15.4692 7.02369 15.4692 7.34027 15.6645 7.53553C15.8597 7.7308 16.1763 7.7308 16.3716 7.53553L19.5536 4.35355ZM0 4L0 4.5L19.2 4.5L19.2 4L19.2 3.5L0 3.5L0 4Z"
                        fill="white"
                      />
                    </svg>
                  </div>
                </div>

                {/* Title - luôn hiển thị */}
                <div className="absolute bottom-0 left-0 z-1 w-full px-4 pb-4 text-center text-lg font-bold text-white uppercase md:px-8 md:pb-8 md:text-2xl">
                  {slide.title}
                </div>

                {/* Background overlay khi content hiển thị */}
                <div
                  className={`absolute inset-0 bg-primary/90 transition-opacity duration-500 ${visibleSlides[slide.id] ? "opacity-100" : "opacity-0"}`}
                ></div>
                {/* Toggle button */}
                <button
                  type="button"
                  className={`absolute top-1/2 left-1/2 z-10 flex h-18 w-18 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/20 transition-opacity duration-300 ${visibleSlides[slide.id] ? "opacity-0" : "opacity-0 group-hover:opacity-100"}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleVisibility(slide.id);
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
                        fillRule="evenodd"
                        clipRule="evenodd"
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
      {/* <div className="container_frame">
        <div className="mt-6   flex justify-end  gap-3 ">
          <div
            // eslint-disable-next-line tailwindcss/no-custom-classname
            className="utility-prev-btn flex  h-16 w-16 cursor-pointer items-center justify-center border border-[rgba(137,122,78,0.2)] transition-colors hover:bg-[rgba(69,95,74,0.1)]"
            role="button"
            aria-label="Previous slide"
            aria-controls="swiper-wrapper-54c36be596104915a"
          >
            <svg
              width="21"
              height="8"
              viewBox="0 0 21 8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                opacity="0.4"
                d="M1.04801 4.35355C0.852747 4.15829 0.852747 3.84171 1.04801 3.64645L4.22999 0.464466C4.42525 0.269204 4.74183 0.269204 4.9371 0.464466C5.13236 0.659728 5.13236 0.976311 4.9371 1.17157L2.10867 4L4.9371 6.82843C5.13236 7.02369 5.13236 7.34027 4.9371 7.53553C4.74183 7.7308 4.42525 7.7308 4.22999 7.53553L1.04801 4.35355ZM20.6016 4L20.6016 4.5L1.40156 4.5L1.40156 4L1.40156 3.5L20.6016 3.5L20.6016 4Z"
                fill="#897A4E"
              />
            </svg>
          </div>
          <div
            // eslint-disable-next-line tailwindcss/no-custom-classname
            className="utility-next-btn flex  h-16 w-16 cursor-pointer items-center justify-center border border-[rgba(137,122,78,0.2)] transition-colors hover:bg-[rgba(69,95,74,0.1)]"
            role="button"
            aria-label="Next slide"
            aria-controls="swiper-wrapper-54c36be596104915a"
          >
            <svg
              width="21"
              height="8"
              viewBox="0 0 21 8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M19.952 3.64645C20.1473 3.84171 20.1473 4.15829 19.952 4.35355L16.77 7.53553C16.5747 7.7308 16.2582 7.7308 16.0629 7.53553C15.8676 7.34027 15.8676 7.02369 16.0629 6.82843L18.8913 4L16.0629 1.17157C15.8676 0.976311 15.8676 0.659728 16.0629 0.464466C16.2582 0.269204 16.5747 0.269204 16.77 0.464466L19.952 3.64645ZM0.398438 4L0.398438 3.5L19.5984 3.5V4V4.5L0.398437 4.5L0.398438 4Z"
                fill="#897A4E"
              />
            </svg>
          </div>
        </div>
      </div> */}
    </section>
  );
};
