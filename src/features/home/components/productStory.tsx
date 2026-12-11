import Image from "next/image";

export default function ProductStory() {
  return (
    <section className="">
      <div className="px-5">
        <p className="text-xs font-medium text-muted-foreground mb-1">
          درباره محصول
        </p>
        <h2 className="font-medium text-2xl max-w-72 mb-2">
          برای هر چیزی که با توست جزئیات اهمیت دارد
        </h2>
        <p className="text-sm text-muted-foreground max-w-72 mb-4">
          در طراحی این محصول، راحتی، فرم و جزئیات در کنار هم قرار گرفته‌اند تا
          چیزی ساده، خوش‌ساخت و مناسب استفاده‌ی روزمره شکل بگیرد.
        </p>
      </div>
      <div className="relative">
        <div className="relative aspect-[1.25] w-4/5 right-5">
          {/* TODO: Fill the alt accourdingly */}
          {/* TODO: Set appropriate width for optimization */}
          <Image
            src={"/images/home/product-story-main.jpg"}
            alt="placeholder"
            fill
            className="object-center object-cover"
          />
        </div>
        <div className="absolute left-5 bottom-0 aspect-[0.8] w-1/3 border">
          <Image
            src={"/images/home/product-story-main.jpg"}
            alt="placeholder"
            fill
            className="object-center object-cover"
          />
        </div>
      </div>
    </section>
  );
}
