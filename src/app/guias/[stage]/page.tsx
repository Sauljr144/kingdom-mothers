import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { LessonCard } from "@/components/molecules/LessonCard";
import { BannerPage } from "@/components/templates/BannerPage";
import { findStage, stages } from "@/data/stages";

/* Every guide is pre-built, so wait for the whole page instead of showing a placeholder. */
export const instant = false;

export function generateStaticParams() {
  return stages.map(({ slug }) => ({ stage: slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/guias/[stage]">): Promise<Metadata> {
  return { title: findStage((await params).stage)?.name };
}

export default async function StagePage({ params }: PageProps<"/guias/[stage]">) {
  const stage = findStage((await params).stage);
  if (!stage) notFound();

  return (
    <BannerPage
      title={stage.name}
      subtitle={`${stage.lessons.length} Lecciones`}
      image="/images/banners/etapa.png"
    >
      <Container className="mt-12 lg:mt-32">
        <Heading>
          {stage.name}: {stage.headline}
        </Heading>
        <div className="mt-6 space-y-6 font-heading text-copy lg:text-[clamp(1.25rem,0.6rem+1.3vw,2rem)]">
          {stage.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <Heading className="mt-14">Guías en esta etapa</Heading>
        <ol className="mt-6 space-y-6 lg:space-y-16">
          {stage.lessons.map((lesson) => (
            <li key={lesson.slug}>
              <LessonCard lesson={lesson} stageSlug={stage.slug} />
            </li>
          ))}
        </ol>
      </Container>
    </BannerPage>
  );
}
