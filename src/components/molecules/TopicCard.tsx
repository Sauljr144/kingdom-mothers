import Image from "next/image";
import Link from "next/link";

interface TopicCardProps {
  title: string;
  image: string;
  description: string;
  href: string;
}

/** The title is part of the artwork, so it is repeated as the image's alt text. */
export function TopicCard({ title, image, description, href }: TopicCardProps) {
  return (
    <Link
      href={href}
      className="flex h-full flex-col rounded-card bg-page p-3 pb-10 transition-shadow hover:shadow-xl lg:pt-10 2xl:min-h-[34rem]"
    >
      <Image
        src={image}
        alt={title}
        width={354}
        height={199}
        sizes="(min-width: 1280px) 25vw, (min-width: 640px) 45vw, 90vw"
        className="h-auto w-full rounded-card"
      />
      <p className="mt-6 px-4 text-base">{description}</p>
    </Link>
  );
}
