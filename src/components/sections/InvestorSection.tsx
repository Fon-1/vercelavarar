'use client';

/* eslint-disable @next/next/no-img-element */
/* eslint-disable tailwindcss/no-custom-classname */
import type { Swiper as SwiperType } from 'swiper';
import React, { useRef } from 'react';
import { EffectFade } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';

export const InvestorSection = () => {
  const leftSwiperRef = useRef<SwiperType | null>(null);
  const rightSwiperRef = useRef<SwiperType | null>(null);

  // Investor slides data
  const investorSlides = [
    {
      id: 1,
      image: '/wp-content/uploads/2025/08/Frame-1984078810.png',
      quote: 'Khi Masterise Group chuyển mình, chúng tôi cũng chuyển mình. Từ một đội ngũ bán hàng gắn liền với các dự án nhà ở cao cấp, chúng tôi nay đảm nhận vai trò kết nối chiến lược toàn diện – từ chính sách đến quản trị hoạt động. Áp lực lớn hơn, nhưng cũng là cơ hội để thể hiện bản lĩnh và tinh thần tiên phong. Với niềm tin chung và sự đồng lòng, tôi tin rằng chúng tôi không chỉ chinh phục mục tiêu, mà còn góp phần thiết lập chuẩn mực vận hành mới cho một hệ sinh thái bất động sản, hạ tầng và dịch vụ bền vững, mang tầm vóc quốc gia.',
      name: 'JULIAN WYATT1',
      position: 'GIÁM ĐỐC KHỐI QUẢN LÝ BẤT ĐỘNG SẢN',
    },
    {
      id: 2,
      image: '/wp-content/uploads/2025/08/Frame-1984078810.png',
      quote: 'Khi Masterise Group chuyển mình, chúng tôi cũng chuyển mình. Từ một đội ngũ bán hàng gắn liền với các dự án nhà ở cao cấp, chúng tôi nay đảm nhận vai trò kết nối chiến lược toàn diện – từ chính sách đến quản trị hoạt động. Áp lực lớn hơn, nhưng cũng là cơ hội để thể hiện bản lĩnh và tinh thần tiên phong. Với niềm tin chung và sự đồng lòng, tôi tin rằng chúng tôi không chỉ chinh phục mục tiêu, mà còn góp phần thiết lập chuẩn mực vận hành mới cho một hệ sinh thái bất động sản, hạ tầng và dịch vụ bền vững, mang tầm vóc quốc gia.',
      name: 'JULIAN WYATT2',
      position: 'GIÁM ĐỐC KHỐI QUẢN LÝ BẤT ĐỘNG SẢN',
    },
    {
      id: 3,
      image: '/wp-content/uploads/2025/08/Frame-1984078810.png',
      quote: 'Khi Masterise Group chuyển mình, chúng tôi cũng chuyển mình. Từ một đội ngũ bán hàng gắn liền với các dự án nhà ở cao cấp, chúng tôi nay đảm nhận vai trò kết nối chiến lược toàn diện – từ chính sách đến quản trị hoạt động. Áp lực lớn hơn, nhưng cũng là cơ hội để thể hiện bản lĩnh và tinh thần tiên phong. Với niềm tin chung và sự đồng lòng, tôi tin rằng chúng tôi không chỉ chinh phục mục tiêu, mà còn góp phần thiết lập chuẩn mực vận hành mới cho một hệ sinh thái bất động sản, hạ tầng và dịch vụ bền vững, mang tầm vóc quốc gia.',
      name: 'JULIAN WYATT3',
      position: 'GIÁM ĐỐC KHỐI QUẢN LÝ BẤT ĐỘNG SẢN',
    },
  ];

  const handleNext = () => {
    leftSwiperRef.current?.slideNext();
    rightSwiperRef.current?.slideNext();
  };

  const handlePrev = () => {
    leftSwiperRef.current?.slidePrev();
    rightSwiperRef.current?.slidePrev();
  };

  return (
    <section id="gallery" className="investor-section relative bg-gradient-to-b from-[#F4EFE8] to-[#C6B299]">
      {/* Investor section content will go here */}
      <div className="py-16 md:py-24">
        <div className="container_frame  relative z-3">
          <div className="mb-6 text-center text-3xl leading-[1.3] font-bold text-primary uppercase md:mb-13 md:text-left md:text-5xl">
            Văn hoá tập Đoàn trong
            <br />
            kỷ nguyên vươn mình
          </div>
        </div>

        <div className="p-right-section relative z-3">
          <div className="flex flex-col gap-8 md:flex-row md:items-end">
            {/* Left */}
            <div className="w-full md:w-[35%]">
              <div className="swiper investor-swiper w-full">
                <Swiper
                  slidesPerView={1}
                  slidesPerGroup={1}
                  spaceBetween={32}
                  loop={true}
                  initialSlide={1}
                  breakpoints={{
                    768: {
                      slidesPerView: 2,
                    },
                  }}
                  onSwiper={(swiper: SwiperType) => {
                    leftSwiperRef.current = swiper;
                  }}
                  className="swiper-wrapper"
                >
                  {investorSlides.map(slide => (
                    <SwiperSlide key={slide.id} className="swiper-slide">
                      <div className="md:aspect-[4/5]">
                        <img
                          className="gradient-investor h-full w-full object-cover"
                          src={slide.image}
                          alt=""
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
            {/* Right */}
            <div className="relative w-full md:w-[65%]">
              <div className="swiper investor-swiper-right w-full">
                <Swiper
                  modules={[EffectFade]}
                  slidesPerView={1}
                  spaceBetween={0}
                  loop={true}
                  effect="fade"
                  fadeEffect={{
                    crossFade: true,
                  }}
                  onSwiper={(swiper: SwiperType) => {
                    rightSwiperRef.current = swiper;
                  }}
                  className="swiper-wrapper"
                >
                  {investorSlides.map(slide => (
                    <SwiperSlide key={slide.id} className="swiper-slide">
                      <div className="flex gap-15">
                        <div className="hidden aspect-[40/53] w-5/10 md:block">
                          <img
                            className="gradient-investor h-full w-full object-cover"
                            src={slide.image}
                            alt=""
                          />
                        </div>
                        <div className="flex-1">
                          <div className="mb-8 text-justify text-sm leading-[1.44] text-primary md:text-left md:text-base">
                            "
                            {slide.quote}
                            "
                          </div>
                          <div className="mb-2 text-2xl font-bold text-primary uppercase">
                            {slide.name}
                          </div>
                          <div className="text-base font-medium text-primary uppercase">
                            {slide.position}
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              <div
                className="bottom-0 left-[calc(50%+62px)] z-10 mt-6 flex   justify-center gap-3 md:absolute  md:justify-end"
              >
                <div
                  className="investor-prev-btn flex h-10 w-10  cursor-pointer items-center justify-center border border-[rgba(135,108,71,0.2)] transition-colors hover:bg-[rgba(69,95,74,0.1)] md:h-16 md:w-16"
                  tabIndex={0}
                  role="button"
                  aria-label="Previous slide"
                  onClick={handlePrev}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handlePrev();
                    }
                  }}
                >
                  <svg
                    className="h-5 w-5 md:h-7 md:w-7"
                    width="21"
                    height="8"
                    viewBox="0 0 21 8"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1.04801 4.35355C0.852747 4.15829 0.852747 3.84171 1.04801 3.64645L4.22999 0.464466C4.42525 0.269204 4.74183 0.269204 4.9371 0.464466C5.13236 0.659728 5.13236 0.976311 4.9371 1.17157L2.10867 4L4.9371 6.82843C5.13236 7.02369 5.13236 7.34027 4.9371 7.53553C4.74183 7.7308 4.42525 7.7308 4.22999 7.53553L1.04801 4.35355ZM20.6016 4L20.6016 4.5L1.40156 4.5L1.40156 4L1.40156 3.5L20.6016 3.5L20.6016 4Z"
                      fill="#876C47"
                    />
                  </svg>
                </div>
                <div
                  className="investor-next-btn flex h-10 w-10  cursor-pointer items-center justify-center border border-[rgba(135,108,71,0.2)] transition-colors hover:bg-[rgba(69,95,74,0.1)] md:h-16 md:w-16"
                  tabIndex={0}
                  role="button"
                  aria-label="Next slide"
                  onClick={handleNext}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleNext();
                    }
                  }}
                >
                  <svg
                    className="h-5 w-5 md:h-7 md:w-7"
                    width="21"
                    height="8"
                    viewBox="0 0 21 8"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M19.952 4.35355C20.1473 4.15829 20.1473 3.84171 19.952 3.64645L16.77 0.464466C16.5747 0.269204 16.2582 0.269204 16.0629 0.464466C15.8676 0.659728 15.8676 0.976311 16.0629 1.17157L18.8913 4L16.0629 6.82843C15.8676 7.02369 15.8676 7.34027 16.0629 7.53553C16.2582 7.7308 16.5747 7.7308 16.77 7.53553L19.952 4.35355ZM0.398438 4L0.398438 4.5L19.5984 4.5L19.5984 4L19.5984 3.5L0.398437 3.5L0.398438 4Z"
                      fill="#876C47"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute inset-0 h-full w-full">
          <img
            className="h-full w-full object-cover"
            src="/assets/images/bg-investor.png"
            alt=""
          />
        </div>
      </div>
    </section>
  );
};
