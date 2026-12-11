import AboutUs from "@/features/home/components/aboutUs";
import Hero from "@/features/home/components/hero";
import ProductSection from "@/features/home/components/products/productSection";
import ProductStory from "@/features/home/components/productStory";

export default async function Page() {
  return (
    <main className="flex flex-col gap-16">
      <Hero />
      <ProductStory />
      <ProductSection />
      <AboutUs />
    </main>
  );
}
