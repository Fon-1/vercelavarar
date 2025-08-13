/* eslint-disable @next/next/no-img-element */
import MasonryGrid from "@/components/MasonryGrid";

type Props = {
  home: any;
};

export const GallerySection = ({ home }: Props) => {
  // Convert images to masonry items
  const masonryItems =
    home?.community_activities?.images?.map((item: any) => ({
      id: item.id,
      content: (
        <img
          src={item.url}
          alt=""
          className="w-full h-auto rounded-lg object-cover"
        />
      ),
    })) || [];

  return (
    <section className="gallery-section">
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
            700: 5,
            500: 5,
          }}
          className="custom-masonry-class"
          columnClassName="custom-column-class"
        />
      </div>
    </section>
  );
};
