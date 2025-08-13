"use client";

import React from "react";
import Masonry from "react-masonry-css";

type MasonryGridProps = {
  items: Array<{
    id: string | number;
    content: React.ReactNode;
    height?: string;
  }>;
  breakpointCols?: number | { [key: number]: number; default?: number };
  className?: string;
  columnClassName?: string;
};

const defaultBreakpointCols = {
  default: 4,
  1100: 3,
  700: 2,
  500: 1,
};

const MasonryGrid: React.FC<MasonryGridProps> = ({
  items,
  breakpointCols = defaultBreakpointCols,
  className = "",
  columnClassName = "",
}) => {
  return (
    <Masonry
      breakpointCols={breakpointCols}
      className={`masonry-grid ${className}`}
      columnClassName={`masonry-grid_column ${columnClassName}`}
    >
      {items.map((item) => (
        <div
          key={item.id}
          className="masonry-item"
          style={{ height: item.height }}
        >
          {item.content}
        </div>
      ))}
    </Masonry>
  );
};

export default MasonryGrid;
