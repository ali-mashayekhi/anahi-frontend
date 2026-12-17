import { HomeProductConfiguration } from "@/features/products/types/product-detail";
import { Dispatch, SetStateAction } from "react";

interface HomeMultiColorSwatchProps {
  productStyle: HomeProductConfiguration;
  selectedStyle: HomeProductConfiguration;
  setSelectedStyle: Dispatch<SetStateAction<HomeProductConfiguration>>;
}

export default function HomeMultiColorSwatch({
  productStyle,
  selectedStyle,
  setSelectedStyle,
}: HomeMultiColorSwatchProps) {
  const isSelected =
    selectedStyle.colors.length === productStyle.colors.length &&
    selectedStyle.colors.every((color) =>
      productStyle.colors.some(
        (selectedColor) => selectedColor.id === color.id,
      ),
    );

  const slice = 360 / productStyle.colors.length;

  const gradient = productStyle.colors
    .map((color, index) => {
      const start = index * slice;
      const end = (index + 1) * slice;

      return `${color.hex_code} ${start}deg ${end}deg`;
    })
    .join(", ");

  return (
    <button
      type="button"
      className={`relative flex h-8 w-8 items-center justify-center rounded-full border ${
        isSelected ? "border-primary" : "border-transparent"
      }`}
      onClick={() => {
        setSelectedStyle(productStyle);
      }}
    >
      <span
        className="h-6 w-6 rounded-full"
        style={{
          background: `conic-gradient(${gradient})`,
        }}
      />
    </button>
  );
}
