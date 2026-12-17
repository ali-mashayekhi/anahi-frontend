"use client";

import { HomeProductConfiguration } from "@/features/products/types/product-detail";
import { formatMoney } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ProductColors from "./productColors";

interface ProductStyleProps {
  productStyles: HomeProductConfiguration[];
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
