import Image from "next/image";
import type { ReactNode } from "react";

/** Rounded section with the soft paper texture behind it. */
export function TexturedSection({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <section
      id={id}
      className="relative mx-auto max-w-site overflow-hidden rounded-card py-14 lg:py-20"
    >
      <Image
        src="/images/home/section-texture.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="relative">{children}</div>
    </section>
  );
}
