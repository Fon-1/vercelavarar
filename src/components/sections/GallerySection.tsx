/* eslint-disable @next/next/no-img-element */
import MasonryGrid from "@/components/MasonryGrid";

type Props = {
  home: any;
};

export const GallerySection = ({ home }: Props) => {
  // Convert images to masonry items
  const masonryItems =
    home?.community_activities?.list_image?.map((item: any) => ({
      id: item.id,
      content: (
        <div className="relative">
          <div className="absolute inset-0 h-[34%] w-full bg-[linear-gradient(180deg,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0)_100%)]"></div>
          <div className="absolute px-4 w-full inset-0 top-4 text-white text-[10px]">
            {item.title}
          </div>
          <img
            src={item.image.formats.large.url}
            alt=""
            className="w-full h-auto  object-cover"
          />
        </div>
      ),
    })) || [];

  return (
    <section className="gallery-section pb-16 md:pb-24">
      <div className="container_frame">
        <div
          className="text-3xl md:text-5xl mb-6 md:mb-14 text-white  leading-[1.3] uppercase font-bold"
          dangerouslySetInnerHTML={{
            __html: home?.community_activities?.title || "",
          }}
        />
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
    </section>
  );
};
