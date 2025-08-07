/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useState } from 'react';
import { ModalStory } from '../ModalStory';

export const StorySection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    console.log('Opening modal...'); // Debug log
    setIsModalOpen(true);
  };
  const closeModal = () => {
    console.log('Closing modal...'); // Debug log
    setIsModalOpen(false);
  };

  return (
    <section id="story" className="story-section relative bg-accent">
      {/* Story section content will go here */}
      <div className="container_frame inset-0 py-16 md:absolute md:py-24">
        <img src="/assets/images/pattern-story.png" alt="" className="pointer-events-none absolute top-0 left-1/2 z-20 h-auto w-[45%] -translate-x-1/2 object-contain" />
        <div className="relative flex-1 md:px-25">
          <div className="mb-1 text-center text-3xl leading-[1.3] font-bold text-primary uppercase md:text-5xl">
            Về masterise Group
          </div>
          <div className="mb-6 text-center text-3xl font-medium text-primary uppercase">HỆ SINH THÁI BẤT ĐỘNG SẢN QUỐC TẾ</div>
          <article className="mx-auto mb-6 w-full text-justify leading-[1.42] text-primary md:w-[60%] line-clamp-11">
            Masterise Group là tập đoàn phát triển bất động sản quốc tế, tiên
            phong kiến tạo hệ sinh thái toàn diện – từ bất động sản nhà ở đến
            các lĩnh vực chiến lược như hạ tầng, khách sạn và logistics. Khởi
            nguồn từ năm 2007 với tên gọi Thảo Điền Investment, chúng tôi chính
            thức đổi tên thành Masterise Group vào năm 2019 – đánh dấu bước
            chuyển mình chiến lược với định hướng phát triển các dự án tại vị
            trí đắc địa, ứng dụng chuẩn sống toàn cầu và tạo nên dấu ấn khác
            biệt trên thị trường.
            <br />
            <br />
            Hành trình phát triển của chúng tôi bắt đầu với Masterise Homes –
            thương hiệu tiên phong đưa tiêu chuẩn quốc tế vào mọi khía cạnh phát
            triển dự án, vận hành và quản lý bất động sản tại Việt Nam. Từ bộ
            sưu tập phong cách sống đương đại Masteri, đến biểu tượng chất sống
            tinh anh Lumière, hay các dự án bất động sản hàng hiệu hợp tác cùng
            những thương hiệu toàn cầu như Marriott International và Elie Saab –
            Masterise Homes không ngừng dẫn dắt thị trường bằng chất lượng vượt
            trội, trải nghiệm sống đẳng cấp và giá trị bền vững.
          </article>

          <button
            onClick={openModal}
            className="group flex mx-auto cursor-pointer items-center justify-center gap-2 font-bold text-primary hover:text-primary/80 transition-colors"
          >
            Xem thêm
            <svg
              className="transition-transform duration-300 group-hover:translate-x-1"
              width="21"
              height="8"
              viewBox="0 0 21 8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M19.952 3.64645C20.1473 3.84171 20.1473 4.15829 19.952 4.35355L16.77 7.53553C16.5747 7.7308 16.2582 7.7308 16.0629 7.53553C15.8676 7.34027 15.8676 7.02369 16.0629 6.82843L18.8913 4L16.0629 1.17157C15.8676 0.976311 15.8676 0.659728 16.0629 0.464466C16.2582 0.269204 16.5747 0.269204 16.77 0.464466L19.952 3.64645ZM0.398438 4L0.398438 3.5L19.5984 3.5V4V4.5L0.398437 4.5L0.398438 4Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
      </div>
      <img
        className="h-auto w-full"
        src="/assets/images/img-story.jpg"
        alt=""
      />

      <ModalStory
        isOpen={isModalOpen}
        onRequestClose={closeModal}
      />
    </section>
  );
};
