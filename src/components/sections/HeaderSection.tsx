/* eslint-disable tailwindcss/no-custom-classname */
/* eslint-disable style/quotes */
/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useState } from "react";

export const HeaderSection = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const [lastScrollTop, setLastScrollTop] = useState(0);

  // Static data to replace PHP variables
  const staticData = {
    vr360_link: "#vr360",
    vr360_text: "VR 360",
    wpml_current_lang: "en", // or "vi"
    website_logo: {
      url: "/assets/images/img-logo.png",
      alt: "Logo Website",
    },
    theme: {
      link: "",
    },
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop,
        behavior: "smooth",
      });
    }
    closeMenu();
  };

  // Handle scroll events for header hide/show
  useEffect(() => {
    const handleScroll = () => {
      const st = window.pageYOffset || document.documentElement.scrollTop;

      if (st > lastScrollTop) {
        setIsHeaderHidden(true);
      } else {
        setIsHeaderHidden(false);
      }

      setLastScrollTop(st <= 0 ? 0 : st);

      // Add change class when scrolled
      const header = document.getElementById("header1");
      if (header) {
        if (st > 0) {
          header.classList.add("change");
        } else {
          header.classList.remove("change");
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollTop]);

  return (
    <div>
      <header className="header py-4" id="header1">
        <div
          className={`container_frame header relative z-2 mx-auto h-full ${isHeaderHidden ? "hide" : ""}`}
        >
          <div className="flex items-center gap-10">
            <div className="--headerRight">
              <button
                type="button"
                className="--tabBar relative h-11 w-max cursor-pointer rounded-[2px] border border-[rgba(238,246,231,0.2)] px-5 uppercase"
                onClick={toggleMenu}
              >
                <div className="flex items-center justify-center gap-[10px]">
                  <div className="--tab">
                    <svg
                      width="21"
                      height="12"
                      viewBox="0 0 21 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M20.4285 12.0003H1.22768C0.912936 12.0003 0.65625 11.7436 0.65625 11.4289C0.65625 11.1141 0.912947 10.8574 1.22768 10.8574H20.4274C20.7421 10.8574 20.9988 11.1141 20.9988 11.4289C20.9999 11.7436 20.7422 12.0003 20.4285 12.0003Z"
                        fill="#EEF6E7"
                      />
                      <path
                        d="M20.4285 1.14286H1.22768C0.912936 1.14286 0.65625 0.88616 0.65625 0.571429C0.65625 0.256697 0.912947 0 1.22768 0H20.4274C20.7421 0 20.9988 0.256697 20.9988 0.571429C20.9999 0.886171 20.7422 1.14286 20.4285 1.14286Z"
                        fill="#EEF6E7"
                      />
                      <path
                        d="M20.4291 6.57059H5.28627C4.97153 6.57059 4.71484 6.31389 4.71484 5.99916C4.71484 5.68443 4.97154 5.42773 5.28627 5.42773H20.4291C20.7439 5.42773 21.0006 5.68443 21.0006 5.99916C21.0006 6.31389 20.7427 6.57059 20.4291 6.57059Z"
                        fill="#EEF6E7"
                      />
                    </svg>
                  </div>
                  <span>Menu</span>
                </div>
              </button>

              <a
                href={staticData.vr360_link}
                target="_blank"
                className="relative flex h-11 w-max cursor-pointer items-center justify-center gap-2.5 rounded-[2px] border border-[rgba(238,246,231,0.2)] px-5 text-accent uppercase backdrop-blur-[24px]"
              >
                <svg
                  width="21"
                  height="8"
                  viewBox="0 0 21 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.645664 4.35355C0.450403 4.15829 0.450403 3.84171 0.645664 3.64645L3.82764 0.464466C4.02291 0.269204 4.33949 0.269204 4.53475 0.464466C4.73001 0.659728 4.73001 0.976311 4.53475 1.17157L1.70633 4L4.53475 6.82843C4.73001 7.02369 4.73001 7.34027 4.53475 7.53553C4.33949 7.7308 4.02291 7.7308 3.82764 7.53553L0.645664 4.35355ZM20.1992 4L20.1992 4.5L0.999218 4.5L0.999218 4L0.999218 3.5L20.1992 3.5L20.1992 4Z"
                    fill="white"
                  />
                </svg>
                <div className="hidden md:block">Trở lại Masterise Group</div>
              </a>
            </div>
          </div>

          <div className="--headerLeft items-center gap-4 flex">
            <div className="flex items-center gap-2.5 text-accent">
              <div className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-[rgba(238,246,231,0.2)]">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18 16V14.3541C18 13.5363 17.5021 12.8008 16.7428 12.4971L14.7086 11.6835C13.7429 11.2971 12.6422 11.7156 12.177 12.646L12 13C12 13 9.5 12.5 7.5 10.5C5.5 8.5 5 6 5 6L5.35402 5.82299C6.28438 5.35781 6.70285 4.25714 6.31654 3.29136L5.50289 1.25722C5.19916 0.497903 4.46374 0 3.64593 0H2C0.895431 0 0 0.89543 0 2C0 10.8366 7.16344 18 16 18C17.1046 18 18 17.1046 18 16Z"
                    fill="#EEF6E7"
                  />
                </svg>
              </div>
            </div>
            <select className="select h-11 select-ghost border-accent/20 text-white">
              <option>Vi</option>
              <option>En</option>
            </select>
          </div>
        </div>

        {/* Menu Dropdown */}
        <div
          className={`--listMenu flex flex-col z-50 ${isMenuOpen ? "active" : ""}`}
        >
          <div
            className={`container_frame !absolute top-0 left-0 right-0 h-max py-8 header relative z-2 ${isHeaderHidden ? "hide" : ""}`}
          >
            <div className="lg:flex items-center gap-10">
              <div className="--headerRight">
                <button
                  type="button"
                  className="--tabBar border border-[rgba(238,246,231,0.2)] w-max px-5 h-11 cursor-pointer  relative"
                  onClick={closeMenu}
                >
                  <div className="flex items-center justify-center gap-[10px]">
                    <div className="--tab">
                      <svg
                        width="15"
                        height="14"
                        viewBox="0 0 15 14"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M14 1.00007L1 13M14 12.9999L1 1"
                          stroke="white"
                          strokeWidth="1.14"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <span>Đóng</span>
                  </div>
                </button>
              </div>
            </div>

            <div className="--headerLeft flex gap-8 items-center">
              <div className="flex gap-2.5 text-accent items-center">
                <div className="w-11 h-11 border border-[rgba(238,246,231,0.2)]  flex items-center justify-center">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M18 16V14.3541C18 13.5363 17.5021 12.8008 16.7428 12.4971L14.7086 11.6835C13.7429 11.2971 12.6422 11.7156 12.177 12.646L12 13C12 13 9.5 12.5 7.5 10.5C5.5 8.5 5 6 5 6L5.35402 5.82299C6.28438 5.35781 6.70285 4.25714 6.31654 3.29136L5.50289 1.25722C5.19916 0.497903 4.46374 0 3.64593 0H2C0.895431 0 0 0.89543 0 2C0 10.8366 7.16344 18 16 18C17.1046 18 18 17.1046 18 16Z"
                      fill="#EEF6E7"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="container px-4 flex-1 relative z-2 flex justify-between">
            <div className="w-[56%] hidden md:block">
              <img
                className="w-full h-auto object-cover"
                src="/assets/images/img-header.png"
                alt="Logo Website"
              />
            </div>

            <ul className="--menu gap-4 list-unstyled m-0">
              <li className="pb-2 h-12 flex items-center border-b border-white/10">
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => scrollToSection("story")}
                    className="itemMenu text-xl link cursor-pointer uppercase"
                  >
                    {staticData.wpml_current_lang === "en"
                      ? "about"
                      : "giới thiệu"}
                  </button>
                </div>
              </li>

              <li className="pb-2 h-12 flex items-center border-b border-white/10">
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => scrollToSection("overview")}
                    className="itemMenu text-xl link cursor-pointer uppercase"
                  >
                    {staticData.wpml_current_lang === "en"
                      ? "location"
                      : "vị trí dự án"}
                  </button>
                </div>
              </li>

              <li className="pb-2 h-12 flex items-center border-b border-white/10">
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => scrollToSection("introduction")}
                    className="itemMenu text-xl link cursor-pointer uppercase"
                  >
                    {staticData.wpml_current_lang === "en"
                      ? "master plan"
                      : "tổng mặt bằng"}
                  </button>
                </div>
              </li>

              <li className="pb-2 h-12 flex items-center border-b border-white/10">
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => scrollToSection("util")}
                    className="itemMenu text-xl link cursor-pointer uppercase"
                  >
                    {staticData.wpml_current_lang === "en"
                      ? "amenities"
                      : "tiện ích"}
                  </button>
                </div>
              </li>

              <li className="pb-2 h-12 flex items-center border-b border-white/10">
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => scrollToSection("gallery")}
                    className="itemMenu text-xl link cursor-pointer uppercase"
                  >
                    {staticData.wpml_current_lang === "en"
                      ? "library"
                      : "thư viện"}
                  </button>
                </div>
              </li>

              <li className="pb-2 h-12 flex items-center border-b border-white/10">
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => scrollToSection("slogan")}
                    className="itemMenu text-xl link cursor-pointer uppercase"
                  >
                    {staticData.wpml_current_lang === "en" ? "news" : "tin tức"}
                  </button>
                </div>
              </li>

              <li className="pb-2 h-12 flex items-center">
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => scrollToSection("partner")}
                    className="itemMenu text-xl link cursor-pointer uppercase"
                  >
                    {staticData.wpml_current_lang === "en"
                      ? "contact"
                      : "liên hệ"}
                  </button>
                </div>
              </li>
            </ul>
          </div>
          <img
            className="w-[26%] max-w-[360px] z-3 absolute bottom-0 right-0 h-auto"
            src="/assets/images/img-header-2.png"
            alt=""
          />

          <img
            className="w-[13%] max-w-[200px] z-3 absolute bottom-6 left-6 h-auto"
            src={`${staticData.theme.link}/static/images/homepage/pattern-menu-1.png`}
            alt=""
          />
        </div>

        {/* Background overlay */}
        <button
          type="button"
          // eslint-disable-next-line tailwindcss/classnames-order
          className={`bg_menu pointer-events-none fixed top-0 left-0 z-49 h-[100vh] w-[100vw] bg-[rgba(0,0,0,0.8)] opacity-0 ${isMenuOpen ? "opacity-100 !pointer-events-auto" : ""}`}
          onClick={closeMenu}
          aria-label="Close menu"
        />
      </header>
    </div>
  );
};
