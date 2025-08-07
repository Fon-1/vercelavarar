/* eslint-disable @next/next/no-img-element */
export const BlockSection = () => {
  return (
    // eslint-disable-next-line tailwindcss/no-custom-classname
    <section className="blocks-section">
      <div className="relative  w-full">
        
      <div className="md:absolute pt-10 md:pt-0 top-27 right-15 w-full md:w-5/10  ">
          <div className="container_frame h-full">
            <div className="flex h-full flex-col items-center justify-center">
              <img
                className="mb-6 h-auto md:w-28 w-18"
                src="/assets/images/img-logo.png"
                alt=""
              />
              <div className="mb-6 text-center text-3xl md:text-5xl leading-[1.3] font-bold text-white uppercase">
                Kiến tạo tương lai
                <br />
                Tiến vào kỷ nguyên
                <br />
                Vươn mình
              </div>
              <div className="mb-6 text-center text-sm md:text-lg leading-[1.4] text-white uppercase">
                Masterise Group đồng hành cùng chiến dịch
                <br />
                quốc gia "Fandom Yêu nước – A80"
              </div>
            </div>
          </div>
        </div>
        <img
          className="h-auto w-full object-cover"
          src="/assets/images/img-block.jpg"
          alt=""
        />

      </div>
    </section>
  );
};
