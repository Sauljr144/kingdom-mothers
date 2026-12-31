import Image from "next/image";
import Link from "next/link";
import { Heading } from "@/components/atoms/Heading";
import { stages } from "@/data/stages";

/* Vertical center of each stage in the artwork, as a percentage of its height. */
const stagePositions = [9.3, 18.1, 26.9, 35.9, 44.8, 54.3, 63.3, 72.8, 81.7, 90.7];

/**
 * The labels are painted into the artwork, so each stage gets an invisible link
 * laid over it. Stages alternate between the left and right side of the path.
 */
export function MotherJourney() {
  return (
    <section className="py-16 lg:py-24">
      <Heading size="display" className="px-5 text-center">
        El Recorrido de una Madre
      </Heading>
      <div className="mx-auto mt-8 w-full max-w-[74.5rem] px-4 lg:mt-12">
        <div className="relative aspect-1159/1685 overflow-hidden">
          {/* The file has wide empty margins; this frame crops to the painting. */}
          <div className="absolute top-[-2.55%] left-[-86.3%] h-[105.46%] w-[272.7%]">
            <Image
              src="/images/home/journey.png"
              alt=""
              fill
              sizes="(min-width: 1192px) 3161px, 273vw"
              className="object-cover"
            />
          </div>
          <ol>
            {stages.map((stage, index) => (
              <li key={stage.slug}>
                <Link
                  href={`/guias/${stage.slug}`}
                  aria-label={stage.name}
                  style={{ top: `${stagePositions[index] - 5.5}%` }}
                  className={`absolute h-[11%] rounded-card transition-colors hover:bg-page/30 ${
                    index % 2 === 0 ? "left-[7%] w-[37%]" : "left-[48.5%] w-[44.5%]"
                  }`}
                />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
