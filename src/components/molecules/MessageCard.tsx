import Image from "next/image";
import { Heading } from "@/components/atoms/Heading";

interface MessageCardProps {
  title: string;
  message: string;
  image: string;
  /** Which side the large title sits on at desktop size. */
  titleSide: "left" | "right";
}

export function MessageCard({ title, message, image, titleSide }: MessageCardProps) {
  return (
    <article
      className={`relative flex flex-col items-center gap-6 overflow-hidden rounded-card px-6 py-12 text-center lg:min-h-104 lg:justify-around lg:gap-16 lg:px-24 ${
        titleSide === "right" ? "lg:flex-row-reverse" : "lg:flex-row"
      }`}
    >
      <Image
        src={image}
        alt=""
        fill
        sizes="(min-width: 1536px) 1440px, 100vw"
        className="object-cover"
      />
      <Heading size="display" className="relative xl:text-[5.3rem]">
        {title}
      </Heading>
      <p className="relative max-w-3xl font-heading text-copy font-semibold">
        {message}
      </p>
    </article>
  );
}
