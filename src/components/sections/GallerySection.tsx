/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useMemo, useRef } from "react";
import MasonryGrid from "@/components/MasonryGrid";

type Props = {
  home: any;
};

export const GallerySection = ({ home }: Props) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Convert images to masonry items
  const masonryItems = useMemo(
    () =>
      home?.community_activities?.list_image?.map((item: any) => ({
        id: item.id,
        content: (
          <div className="relative">
            <div className="absolute inset-0 h-[34%] w-full bg-[linear-gradient(180deg,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0)_100%)]"></div>
            <div className="absolute px-4 w-full inset-0 top-4 text-white text-[10px]">
              {item.title}
            </div>
            <img
              src={item.image.formats.small.url}
              alt=""
              className="w-full h-auto  object-cover"
            />
          </div>
        ),
      })) || [],
    [home?.community_activities?.list_image]
  );

  // Auto scroll 1 lần rồi dừng
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) {
      return;
    }

    const scrollSpeed = 0.4; // Tốc độ scroll (pixel per frame)
    let isScrolling = true;
    let hasCompleted = false; // Đánh dấu đã scroll xong
    let animationId: number;

    const autoScroll = () => {
      if (!isScrolling || !scrollContainer || hasCompleted) {
        return;
      }

      scrollContainer.scrollTop += scrollSpeed;

      // Kiểm tra đã scroll đến cuối chưa
      const isAtBottom =
        scrollContainer.scrollTop + scrollContainer.clientHeight >=
        scrollContainer.scrollHeight - 5;

      if (isAtBottom) {
        // Dừng scroll khi đến cuối
        hasCompleted = true;
        isScrolling = false;
        cancelAnimationFrame(animationId);
        return;
      }

      animationId = requestAnimationFrame(autoScroll);
    };

    // Đợi một chút để component render xong
    const startDelay = setTimeout(() => {
      animationId = requestAnimationFrame(autoScroll);
    }, 500); // Tăng delay để người dùng thấy rõ hiệu ứng

    // Tạm dừng khi hover (chỉ khi chưa hoàn thành)
    const handleMouseEnter = () => {
      if (!hasCompleted) {
        isScrolling = false;
      }
    };

    const handleMouseLeave = () => {
      if (!hasCompleted) {
        isScrolling = true;
        animationId = requestAnimationFrame(autoScroll);
      }
    };

    scrollContainer.addEventListener("mouseenter", handleMouseEnter);
    scrollContainer.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      clearTimeout(startDelay);
      cancelAnimationFrame(animationId);
      scrollContainer.removeEventListener("mouseenter", handleMouseEnter);
      scrollContainer.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [masonryItems]);

  return (
    <section className="gallery-section pb-16 md:pb-24">
      <div className="container_frame">
        <div
          className="text-3xl md:text-5xl mb-6 md:mb-14 text-white  leading-[1.3] uppercase font-bold"
          dangerouslySetInnerHTML={{
            __html: home?.community_activities?.title || "",
          }}
        />
        <div
          ref={scrollRef}
          className="h-screen overflow-auto scrollbar-hidden"
        >
          <MasonryGrid
            items={masonryItems}
            breakpointCols={{
              default: 5,
              1100: 5,
              700: 2,
              500: 2,
            }}
            className="custom-masonry-class"
            columnClassName="custom-column-class"
          />
        </div>
      </div>
    </section>
  );
};
