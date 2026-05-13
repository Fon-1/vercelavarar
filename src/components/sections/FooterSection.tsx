"use client";
/* eslint-disable @next/next/no-img-element */
import { memo } from "react";

type Props = {
  footer: any;
};

export const FooterSection = memo(({ footer }: Props) => {
  return (
    <footer id="footer" className="bg-primary pt-16 md:pt-24 relative">
      <div className="container_frame">
        <div className="flex w-full flex-col justify-between md:flex-row">
          <div className="w-full md:w-max">
            <img
              className="mx-auto mb-6 h-20 w-auto object-contain md:mx-0 md:mb-0 md:h-34"
              src="/assets/images/logohome.svg"
              alt="Masterise Group"
            />
          </div>
          {footer?.headquarters?.[0] && (
            <div className="w-full md:w-[28%] mb-6 md:mb-0">
              <div className="mb-6 text-xl font-medium text-white uppercase">
                {footer.headquarters[0].title}
              </div>

              <div className="flex flex-col gap-5">
                {footer.headquarters[0].info_details?.[0] && (
                  <div className="flex flex-col gap-1">
                    <div className="font-mediumm text-base text-white uppercase">
                      {footer.headquarters[0].info_details[0].title}
                    </div>
                    <div className="leading-[1.42] text-white">
                      {footer.headquarters[0].info_details[0].content}
                    </div>
                  </div>
                )}

                <div className=" text-xl md:hidden font-medium text-white uppercase">
                  {footer.headquarters[1].title}
                </div>

                {footer.headquarters[1].info_details?.[0] && (
                  <div className="flex flex-col gap-1 md:hidden">
                    <div className="font-mediumm text-base text-white uppercase">
                      {footer.headquarters[1].info_details[0].title}
                    </div>
                    <div className="leading-[1.42] text-white">
                      {footer.headquarters[1].info_details[0].content}
                    </div>
                  </div>
                )}
                {footer.headquarters[0].info_details?.[1] && (
                  <div className="flex flex-col gap-1">
                    <div className="font-mediumm text-base text-white uppercase">
                      {footer.headquarters[0].info_details[1].title}
                    </div>
                    <div className="leading-[1.42] text-white">
                      {footer.headquarters[0].info_details[1].content}
                    </div>
                  </div>
                )}
                {footer.headquarters[0].info_details?.[2] && (
                  <div className="flex flex-col gap-1">
                    <div className="font-mediumm text-base text-white uppercase">
                      {footer.headquarters[0].info_details[2].title}
                    </div>
                    <div className="leading-[1.42] text-white">
                      {footer.headquarters[0].info_details[2].content}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
          {footer?.headquarters?.[1] && (
            <div className="w-full md:w-[28%]">
              <div className="mb-6 hidden md:block text-xl font-medium text-white uppercase">
                {footer.headquarters[1].title}
              </div>

              <div className="flex flex-col gap-5">
                {footer.headquarters[1].info_details?.[0] && (
                  <div className="md:flex flex-col gap-1 hidden">
                    <div className="font-mediumm text-base text-white uppercase">
                      {footer.headquarters[1].info_details[0].title}
                    </div>
                    <div className="leading-[1.42] text-white">
                      {footer.headquarters[1].info_details[0].content}
                    </div>
                  </div>
                )}
                {footer.headquarters[1].info_details?.[1] && (
                  <div className="flex flex-col gap-1">
                    <div className="font-mediumm text-base text-white uppercase">
                      {footer.headquarters[1].info_details[1].title}
                    </div>
                    <div className="leading-[1.42] text-white">
                      {footer.headquarters[1].info_details[1].content}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="mt-10 border-t border-white/10 py-4 md:mt-20 md:py-7.5">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row md:gap-0">
            <div className="text-center text-xs text-white/70 md:text-left">
              {footer?.copyright}
            </div>
            <div className="flex gap-3">
              {footer?.list_social?.map((item: any) => (
                <a
                  key={item.id}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[2px] border border-white/20 transition-all duration-300 hover:bg-white/20 md:h-11 md:w-11"
                  href={item.link}
                  target="_blank"
                >
                  <i
                    className={`h-3 w-3 text-white object-contain md:h-4 md:w-4 ${item.icon}`}
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <img
        src="/assets/images/pattern-footer.png"
        alt=""
        className="pointer-events-none absolute bottom-0 left-0 z-2 h-auto w-[30%]  object-contain"
      />
      <img
        className="w-[26%] max-w-[360px] z-3 absolute top-0 right-0 h-auto"
        src="/assets/images/img-header-2.png"
        alt=""
      />
    </footer>
  );
});
