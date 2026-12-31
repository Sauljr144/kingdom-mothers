import Image from "next/image";
import Link from "next/link";
import type { Stage } from "@/types/content";

export function StageCard({ stage }: { stage: Stage }) {
  return (
    <Link
      href={`/guias/${stage.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-card transition-shadow hover:shadow-xl"
    >
      <div className="relative aspect-436/516 overflow-hidden">
        <Image
          src={stage.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <p className="absolute inset-x-0 bottom-0 bg-page/30 px-6 py-5 font-heading text-lg font-semibold lg:text-xl">
          {stage.lessons.length} Lecciones
        </p>
      </div>
      <h2
        className={`flex min-h-24 flex-1 items-center justify-center px-4 py-6 text-center font-heading text-2xl font-medium xl:min-h-28 xl:text-3xl ${stage.tintClass}`}
      >
        {stage.name}
      </h2>
    </Link>
  );
}
