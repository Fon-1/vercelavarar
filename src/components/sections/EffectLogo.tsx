/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { memo, useEffect, useState } from "react";
import { useMenu } from "@/contexts";

type Props = {
  header: any;
  locale: string;
};

export const EffectLogo = memo(({ header, locale }: Props) => {
  const path = usePathname();
  const [isAtStorySection, setIsAtStorySection] = useState(false);
  const { isMenuOpen } = useMenu();

  useEffect(() => {
    const handleScroll = () => {
      // Check if user has scrolled away from the very top of the page
      const scrollY = window.scrollY;
      const hasScrolledFromTop = scrollY > 0; // Trigger immediately when scrolling from top
      setIsAtStorySection(hasScrolledFromTop);
    };

    // Add scroll event listener
    window.addEventListener("scroll", handleScroll);

    // Check initial position
    handleScroll();

    // Cleanup
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  console.log(header, "header");
  return (
    <>
      {(path === "/" || path === "/en") && (
        <div
          className={`header-logo pointer-events-none h-screen fixed top-0 left-0 py-4 w-full z-5000 flex justify-center transition-all duration-500 ease-in-out ${
            isMenuOpen ? "opacity-0 invisible" : "opacity-100 visible"
          }`}
        >
          <Link locale={locale} href="/">
            <img
              src={header?.logo?.url}
              alt=""
              className={`object-contain cursor-pointer pointer-events-auto transition-all translate-y-[40vh] duration-800 ease-in-out ${
                isAtStorySection
                  ? "h-[42px] !translate-y-[0]  w-auto"
                  : "h-max w-30"
              }`}
            />
          </Link>
        </div>
      )}
    </>
  );
});
