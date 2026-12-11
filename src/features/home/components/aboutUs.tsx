import { Button } from "@/components/ui/button";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";

export default function AboutUs() {
  return (
    <section className="relative isolate px-5 py-20">
      <Image
        src="/images/home/about-us.png"
        alt=""
        fill
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Optional overlay for text readability */}
      <div className="absolute inset-0 z-0 bg-black/30" />

      <div className="relative flex flex-col items-start justify-center gap-1 text-white max-w-56">
        <h2 className="text-xs text-white/70">درباره آناهی</h2>
        <div className="flex flex-col gap-4">
          <p className="text-xl font-medium leading-relaxed">
            برای چیزهایی که هر روز
            <br />
            با تو هستند با دقت بیشتری <br />
            انتخاب کن.
          </p>

          <Button>
            توضیحات بیشتر
            <HugeiconsIcon icon={ArrowLeft01Icon} />
          </Button>
        </div>
      </div>
    </section>
  );
}
