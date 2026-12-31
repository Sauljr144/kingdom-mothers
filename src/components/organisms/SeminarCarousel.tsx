"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import { Heading } from "@/components/atoms/Heading";
import { IconButton } from "@/components/atoms/IconButton";
import { TexturedSection } from "@/components/molecules/TexturedSection";
import type { Seminar } from "@/types/content";

/** Phones show one poster at a time; larger screens show the neighbors too. */
export function SeminarCarousel({ seminars }: { seminars: Seminar[] }) {
  const [current, setCurrent] = useState(Math.min(1, seminars.length - 1));
  const wrap = (index: number) => (index + seminars.length) % seminars.length;
  const visible = [wrap(current - 1), current, wrap(current + 1)];

  return (
    <TexturedSection id="seminarios">
      <div className="text-center">
        <Heading size="display">Próximos Seminarios</Heading>
        <Heading level={3} className="mt-4">La Pareja</Heading>
      </div>

      <div className="mx-auto mt-6 flex max-w-[93rem] items-center justify-between gap-1 px-2 sm:px-6">
        <IconButton label="Seminario anterior" onClick={() => setCurrent(wrap(current - 1))}>
          <FaAngleLeft aria-hidden className="size-7 text-ink-muted" />
        </IconButton>

        <ul className="flex flex-1 items-center justify-center gap-6 lg:gap-16">
          {visible.map((index, position) => {
            const { title, poster, posterDescription, href } = seminars[index];
            const isCurrent = position === 1;
            return (
              <li
                key={title}
                className={isCurrent ? "w-full max-w-[25.4rem]" : "hidden w-full max-w-[24.6rem] md:block"}
              >
                <Link href={href} className="block rounded-card bg-page p-2.5 transition-shadow hover:shadow-xl">
                  <Image
                    src={poster}
                    alt={posterDescription}
                    width={1135}
                    height={1600}
                    sizes="(min-width: 768px) 30vw, 80vw"
                    className="h-auto w-full rounded-md"
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <IconButton label="Seminario siguiente" onClick={() => setCurrent(wrap(current + 1))}>
          <FaAngleRight aria-hidden className="size-7 text-ink-muted" />
        </IconButton>
      </div>

      <div className="mt-6 flex justify-center">
        {seminars.map(({ title }, index) => (
          <button
            key={title}
            type="button"
            aria-label={`Ver seminario: ${title}`}
            aria-current={index === current}
            onClick={() => setCurrent(index)}
            className="flex size-8 items-center justify-center"
          >
            <span
              className={`size-3 rounded-full ${index === current ? "bg-ink-soft" : "bg-surface-media"}`}
            />
          </button>
        ))}
      </div>
    </TexturedSection>
  );
}
