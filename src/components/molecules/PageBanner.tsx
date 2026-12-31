import Image from "next/image";
import { Heading } from "@/components/atoms/Heading";

interface PageBannerProps {
  title: string;
  subtitle?: string;
  image: string;
}

export function PageBanner({ title, subtitle, image }: PageBannerProps) {
  return (
    <section className="relative flex min-h-56 items-center justify-center overflow-hidden px-5 py-12 text-center lg:min-h-[27.8rem]">
      <Image
        src={image}
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className="object-cover"
      />
      <div className="relative">
        <Heading level={1} size="display">
          {title}
        </Heading>
        {subtitle && <p className="mt-2 font-heading text-lead">{subtitle}</p>}
      </div>
    </section>
  );
}
