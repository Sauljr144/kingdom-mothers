import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CommentsSection } from "@/components/organisms/CommentsSection";
import { LessonContent } from "@/components/organisms/LessonContent";
import { BannerPage } from "@/components/templates/BannerPage";
import { sampleComments } from "@/data/comments";
import { findLesson, findStage, stages } from "@/data/stages";

/* Every guide is pre-built, so wait for the whole page instead of showing a placeholder. */
export const instant = false;

export function generateStaticParams() {
  return stages.flatMap((stage) =>
    stage.lessons.map((lesson) => ({ stage: stage.slug, lesson: lesson.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/guias/[stage]/[lesson]">): Promise<Metadata> {
  const slugs = await params;
  return { title: findLesson(slugs.stage, slugs.lesson)?.title };
}

export default async function LessonPage({
  params,
}: PageProps<"/guias/[stage]/[lesson]">) {
  const slugs = await params;
  const stage = findStage(slugs.stage);
  const lesson = findLesson(slugs.stage, slugs.lesson);
  if (!stage || !lesson) notFound();

  return (
    <BannerPage title={stage.name} subtitle={lesson.title} image="/images/banners/etapa.png">
      <LessonContent lesson={lesson} stage={stage} />
      <CommentsSection key={`${stage.slug}/${lesson.slug}`} initialComments={sampleComments} />
    </BannerPage>
  );
}
