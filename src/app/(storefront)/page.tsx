import AboutUs from "@/features/home/components/aboutUs";
import Hero from "@/features/home/components/hero";

export default async function Page() {
  return (
    <main className="flex flex-col gap-16">
      <Hero />
      <AboutUs />
    </main>
  );
}
