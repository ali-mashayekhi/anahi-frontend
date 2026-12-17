import {
  ConfigurationColor,
  ConfigurationImage,
  ConfigurationPack,
  ProductSize,
} from "@/features/products/types/product-detail";

export interface CartItem {
  variantId: number;
  productId: number;
  productSlug: string;
  sku: string;
  productName: string;
  productSubtitle: string;
  configuration: {
    colors: ConfigurationColor[];
    image: ConfigurationImage;
    pack: ConfigurationPack;
  };
  size: ProductSize;
  price: number;
  quantity: number;
}
