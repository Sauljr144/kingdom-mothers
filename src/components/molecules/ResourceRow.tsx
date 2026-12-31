import { FaChevronDown, FaFileAlt, FaHeadphones, FaVideo } from "react-icons/fa";
import { ButtonLink } from "@/components/atoms/Button";
import { lessonPath } from "@/data/stages";
import type { Resource } from "@/types/content";

const icons = { video: FaVideo, document: FaFileAlt, audio: FaHeadphones };

/** A resource title that opens to show its description. */
export function ResourceRow({ resource }: { resource: Resource }) {
  const Icon = icons[resource.type];
  return (
    <details className="group rounded-card bg-surface-row">
      <summary className="flex min-h-20 cursor-pointer list-none items-center gap-4 rounded-card px-6 py-5 text-lg font-semibold lg:min-h-24 lg:gap-6 lg:px-10 lg:text-2xl [&::-webkit-details-marker]:hidden">
        <Icon aria-hidden className="size-6 shrink-0 lg:size-8" />
        <span className="flex-1">{resource.title}</span>
        <FaChevronDown
          aria-hidden
          className="size-4 shrink-0 transition-transform group-open:rotate-180"
        />
      </summary>
      <div className="flex flex-col items-start gap-5 px-6 pb-6 lg:px-10 lg:pb-8">
        <p className="text-copy">{resource.description}</p>
        <ButtonLink
          href={lessonPath(resource.stageSlug, resource.lessonSlug)}
          className="lg:text-xl"
        >
          Ver lección
        </ButtonLink>
      </div>
    </details>
  );
}
