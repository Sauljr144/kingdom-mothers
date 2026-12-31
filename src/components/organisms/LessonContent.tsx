import Link from "next/link";
import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { LessonActions } from "@/components/molecules/LessonActions";
import { VideoPlayer } from "@/components/molecules/VideoPlayer";
import { resources } from "@/data/resources";
import type { Lesson, Stage } from "@/types/content";

export function LessonContent({ lesson, stage }: { lesson: Lesson; stage: Stage }) {
  const stageResources = resources.filter(({ stageSlug }) => stageSlug === stage.slug);
  const resourcesPath = `/recursos?categoria=${stage.slug}`;

  return (
    <Container className="mt-12 lg:mt-40">
      <VideoPlayer title={lesson.title} />

      <div className="mt-10 flex flex-col justify-between gap-3 lg:mt-28 lg:flex-row lg:items-start">
        <h2 className="font-heading font-semibold text-4xl lg:text-5xl">{lesson.title}</h2>
        <LessonActions lesson={lesson} />
      </div>

      <div className="mt-6 space-y-10 text-copy">
        <section>
          <Heading level={3} size="subtitle">Propósito del estudio:</Heading>
          <p className="mt-3">{lesson.purpose}</p>
        </section>

        <section>
          <Heading level={3} size="subtitle">Versículo/Cita Fundamental:</Heading>
          <div className="mt-3 space-y-5">
            {lesson.keyPassage.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section>
          <Heading level={3} size="subtitle">Rescatando puntos</Heading>
          <ol className="mt-3 list-decimal space-y-2 pl-8">
            {lesson.keyPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ol>
        </section>

        <section>
          <Heading level={3} size="subtitle">Recursos</Heading>
          <ul className="mt-3 list-disc space-y-1 pl-8">
            {stageResources.map(({ id, title }) => (
              <li key={id}>{title}</li>
            ))}
          </ul>
          <Link
            href={resourcesPath}
            className="mt-3 inline-block py-2 font-heading text-lg font-semibold underline lg:text-xl"
          >
            Ver Más Recursos
          </Link>
        </section>
      </div>
    </Container>
  );
}
