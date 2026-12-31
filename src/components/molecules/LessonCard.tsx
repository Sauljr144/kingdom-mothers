import Image from "next/image";
import Link from "next/link";
import { lessonPath } from "@/data/stages";
import type { Lesson } from "@/types/content";

interface LessonCardProps {
  lesson: Lesson;
  stageSlug: string;
}

export function LessonCard({ lesson, stageSlug }: LessonCardProps) {
  return (
    <Link
      href={lessonPath(stageSlug, lesson.slug)}
      className="relative flex flex-col items-center gap-5 overflow-hidden rounded-card p-6 transition-shadow hover:shadow-xl sm:flex-row sm:gap-8 lg:px-12 lg:py-10"
    >
      <Image
        src="/images/guides/card-texture.png"
        alt=""
        fill
        sizes="(min-width: 1536px) 1440px, 100vw"
        className="object-cover"
      />
      <Image
        src={lesson.image}
        alt=""
        width={298}
        height={251}
        className="relative h-auto w-36 shrink-0 sm:w-44 lg:w-64"
      />
      <div className="relative w-full font-heading">
        <p className="font-bold text-ink-soft lg:text-xl">Guía {lesson.number}</p>
        <h3 className="mt-1 text-xl font-bold lg:text-2xl">{lesson.title}</h3>
        <p className="mt-2 text-copy">{lesson.summary}</p>
      </div>
    </Link>
  );
}
