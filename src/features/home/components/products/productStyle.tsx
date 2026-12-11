"use client";

import Image from "next/image";
import ProductColors from "./productColors";
import { HomeProductStyle } from "@/features/products/types/product-detail";
import { useState } from "react";
import { formatMoney } from "@/lib/utils";
import Link from "next/link";

interface ProductStyleProps {
  productStyles: HomeProductStyle[];
}

export default function ProductStyle({ productStyles }: ProductStyleProps) {
  const [selectedStyle, setSelectedStyle] = useState(productStyles[0]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-col gap-2 items-center">
        <p className="text-lg font-medium text-center min-h-7">
          {selectedStyle.min_price ? (
            <>
              <span className="text-sm text-muted-foreground font-normal">
                تومان
              </span>{" "}
              {formatMoney(selectedStyle.min_price)}
            </>
          ) : (
            <span className="text-sm text-muted-foreground font-normal">
              ناموجود
            </span>
          )}
        </p>
        <ProductColors
          productStyles={productStyles}
          selectedStyle={selectedStyle}
          setSelectedStyle={setSelectedStyle}
        />
      </div>

      <Link
        href={"/products/calvin-klein"}
        className="relative w-full max-w-72 aspect-[0.75]"
      >
        {/* TODO: Fix the alt */}
        <Image
          src={
            selectedStyle?.images[0]?.image
              ? selectedStyle.images[0].image
              : "/images/home/product-story-main.jpg"
          }
          alt={selectedStyle.images[0]?.alt}
          fill
          className="object-center object-cover"
        />
      </Link>
    </div>
  );
}
