"use client";

import { HomeProductConfiguration } from "@/features/products/types/product-detail";
import HomeMultiColorSwatch from "./homeMultiColorSwatch";
import HomeSingleColorSwatch from "./homeSingleColorSwatch";

interface ProductColorsProps {
  productStyles: HomeProductConfiguration[];
  selectedStyle: HomeProductConfiguration;
  setSelectedStyle: React.Dispatch<
    React.SetStateAction<HomeProductConfiguration>
  >;
}

export default function ProductColors({
  productStyles,
  selectedStyle,
  setSelectedStyle,
}: ProductColorsProps) {
  return (
    <div className="flex gap-3 flex-wrap">
      {productStyles.map((style) => {
        const colors = style.colors;
        if (colors.length === 1)
          return (
            <HomeSingleColorSwatch
              key={style.id}
              productStyle={style}
              selectedStyle={selectedStyle}
              setSelectedStyle={setSelectedStyle}
            />
          );
        if (colors.length > 1)
          return (
            <HomeMultiColorSwatch
              key={style.id}
              productStyle={style}
              selectedStyle={selectedStyle}
              setSelectedStyle={setSelectedStyle}
            />
          );
      })}
    </div>
  );
}
