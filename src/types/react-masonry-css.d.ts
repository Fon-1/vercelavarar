declare module "react-masonry-css" {
  import type { ReactNode } from "react";

  type MasonryProps = {
    breakpointCols?: number | { [key: number]: number };
    className?: string;
    columnClassName?: string;
    children?: ReactNode;
  };

  const Masonry: React.FC<MasonryProps>;
  export default Masonry;
}
