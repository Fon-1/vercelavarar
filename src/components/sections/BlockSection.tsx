/* eslint-disable @next/next/no-img-element */
type Props = {
  home: any;
};

export const BlockSection = ({ home }: Props) => {
  return (
    <section className="blocks-section">
      <div className="relative  w-full">
        {/* <div className="absolute hidden md:block pt-10 md:pt-0 h-max bottom-4 md:bottom-unset md:top-27 right-0 md:right-15 w-full md:w-5/10  ">
          <div className="h-full">
            <div className="flex h-full flex-col items-center justify-center">
              <img
                className="mb-6 h-auto md:w-28 w-18"
                src={home?.info_banner?.logo?.url}
                alt=""
              />
              <div
                className="mb-6 text-center text-2xl md:text-4xl leading-[1.3] font-bold text-white uppercase"
                dangerouslySetInnerHTML={{
                  __html: home?.info_banner?.title || "",
                }}
              />

              <div
                className="mb-6 text-center text-sm md:text-lg leading-[1.4] text-white uppercase"
                dangerouslySetInnerHTML={{
                  __html: home?.info_banner?.subtitle || "",
                }}
              />
            </div>
          </div>
        </div>
        <div className="absolute md:hidden  md:pt-0 h-max top-1/2 -translate-y-1/2  w-full   ">
          <div className="md:h-full">
            <div className="flex h-full flex-col items-center justify-center">
              <img
                className="mb-6 h-auto md:w-28 w-18"
                src={home?.info_banner?.logo?.url}
                alt=""
              />
              <div
                className="mb-6 text-center text-2xl md:text-4xl leading-[1.3] font-bold text-white uppercase"
                dangerouslySetInnerHTML={{
                  __html: home?.info_banner?.title || "",
                }}
              />

              <div
                className="mb-6 text-center text-sm md:text-lg leading-[1.4] text-white uppercase"
                dangerouslySetInnerHTML={{
                  __html: home?.info_banner?.subtitle || "",
                }}
              />
            </div>
          </div>
        </div> */}
        <img
          className="h-auto w-full hidden md:block object-cover"
          src={home?.info_banner?.banner?.url}
          alt=""
        />
        <img
          src={home?.info_banner?.bannerMobi?.formats?.large?.url}
          alt=""
          className="w-full md:hidden h-screen object-cover"
        />
      </div>
    </section>
  );
};
