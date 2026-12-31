import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/atoms/Container";
import { SearchResults, type SearchEntry } from "@/components/organisms/SearchResults";
import { BannerPage } from "@/components/templates/BannerPage";
import { resources } from "@/data/resources";
import { lessonPath, stages } from "@/data/stages";

export const metadata: Metadata = { title: "Buscar" };

const entries: SearchEntry[] = [
  ...stages.map(({ name, slug }) => ({
    title: name,
    kind: "Etapa",
    href: `/guias/${slug}`,
  })),
  ...stages.flatMap((stage) =>
    stage.lessons.map((lesson) => ({
      title: lesson.title,
      kind: `Lección · ${stage.name}`,
      href: lessonPath(stage.slug, lesson.slug),
    })),
  ),
  ...resources.map(({ title, stageSlug }) => ({
    title,
    kind: "Recurso",
    href: `/recursos?categoria=${stageSlug}`,
  })),
];

export default function SearchPage() {
  return (
    <BannerPage title="Buscar" image="/images/banners/guias.png">
      <Container className="mt-12 min-h-96 lg:mt-20">
        <Suspense fallback={<p>Buscando…</p>}>
          <SearchResults entries={entries} />
        </Suspense>
      </Container>
    </BannerPage>
  );
}
