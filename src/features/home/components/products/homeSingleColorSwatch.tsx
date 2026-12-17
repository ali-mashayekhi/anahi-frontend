import { HomeProductConfiguration } from "@/features/products/types/product-detail";
import { Dispatch, SetStateAction } from "react";

interface HomeSingleColorSwatchProps {
  productStyle: HomeProductConfiguration;
  selectedStyle: HomeProductConfiguration;
  setSelectedStyle: Dispatch<SetStateAction<HomeProductConfiguration>>;
}

export default function HomeSingleColorSwatch({
  productStyle,
  selectedStyle,
  setSelectedStyle,
}: HomeSingleColorSwatchProps) {
  const isSelected =
    selectedStyle.colors.length === 1 &&
    productStyle.colors[0].id === selectedStyle.colors[0].id;

  return (
    <button
      type="button"
      className={`relative flex h-8 w-8 items-center justify-center rounded-full border ${
        isSelected ? "border-primary" : "border-transparent"
      }`}
      onClick={() => {
        setSelectedStyle(productStyle);
      }}
      aria-label={productStyle.colors[0].name}
    >
      <span
        className="relative h-6 w-6 rounded-full"
        style={{ backgroundColor: productStyle.colors[0].hex_code }}
      />
    </button>
  );
}
