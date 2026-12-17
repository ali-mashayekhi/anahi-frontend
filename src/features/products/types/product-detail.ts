export interface ProductDetail {
  id: number;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  composition: string;

  size_guide_title: string;
  size_guide_description: string;
  size_guide_image?: string;

  sizes: ProductSize[];
  configurations: ProductConfiguration[];
  variants: ProductVariant[];
}

export interface ProductSize {
  id: number;
  info_description: string;
  info_title: string;
  name: string;
}

export interface ProductConfiguration {
  id: number;
  pack: ConfigurationPack;
  colors: ConfigurationColor[];
  images: ConfigurationImage[];
}

export interface ConfigurationPack {
  id: number;
  name: string;
}

export interface ConfigurationColor {
  id: number;
  name: string;
  hex_code: string;
}

export interface ConfigurationImage {
  id: number;
  image: string;
  alt: string;
}

export interface ProductVariant {
  id: number;
  sku: string;
  configuration: number;
  size_ids: number[];
  price: number;
  stock: number;
}

export interface HomeProduct {
  id: number;
  slug: string;
  name: string;
  subtitle: string;
  configurations: HomeProductConfiguration[];
}

export interface HomeProductConfiguration {
  id: number;
  pack: ConfigurationPack;
  colors: ConfigurationColor[];
  images: ConfigurationImage[];
  min_price: number | null;
}
