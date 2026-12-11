import { Button } from "@/components/ui/button";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[85svh] overflow-hidden">
      <Image
        src="/images/home/hero.png"
        alt="عکس کلوین"
        fill
        className="object-cover"
      />
      <div className="absolute inset-x-5 bottom-10 flex flex-col gap-4 items-center">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-medium text-center">نزدیک پوست</h1>
          <p className="text-sm max-w-44 text-center">
            لباس زیر زنانه با تمرکز بر راحتی فرم و جزئیات
          </p>
        </div>
        <Link href={"/products/calvin-klein"}>
          <Button className="w-40" size="sm">
            مشاهده محصول
            <HugeiconsIcon icon={ArrowLeft01Icon} className="size-5" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
