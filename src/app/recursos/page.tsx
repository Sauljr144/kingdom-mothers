import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/atoms/Container";
import { ResourceLibrary } from "@/components/organisms/ResourceLibrary";
import { BannerPage } from "@/components/templates/BannerPage";
import { resources } from "@/data/resources";
import { stages } from "@/data/stages";

export const metadata: Metadata = { title: "Recursos" };

export default function ResourcesPage() {
  const categories = stages.map(({ slug, name }) => ({ value: slug, label: name }));
  return (
    <BannerPage title="Recursos" image="/images/banners/recursos.png">
      <Container className="mt-10 min-h-[36rem] lg:mt-14">
        <Suspense fallback={<p>Cargando recursos…</p>}>
          <ResourceLibrary resources={resources} categories={categories} />
        </Suspense>
      </Container>
    </BannerPage>
  );
}
