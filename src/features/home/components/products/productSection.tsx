import { getHomeProducts } from "@/features/products/services/get-home-products";
import ProductStyle from "./productStyle";
import Link from "next/link";

export default async function ProductSection() {
  const products = await getHomeProducts();

  if (!products || products.length === 0) return;

  return (
    <section className="flex flex-col items-center gap-2">
      <div className="flex flex-col gap-2 items-center">
        <h2 className="text-lg font-medium">
          <Link href={"/products/calvin-klein"}>{products[0].name}</Link>
        </h2>
        <p className="text-sm font-medium text-muted-foreground text-center max-w-44">
          طراحی مینیمال، راحتی ماندگار، مناسب برای استفاده روزمره
        </p>
      </div>
      <ProductStyle productStyles={products[0].configurations} />
    </section>
  );
}
