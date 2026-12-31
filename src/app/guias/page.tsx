import type { Metadata } from "next";
import { Container } from "@/components/atoms/Container";
import { StageCard } from "@/components/molecules/StageCard";
import { BannerPage } from "@/components/templates/BannerPage";
import { stages } from "@/data/stages";

export const metadata: Metadata = { title: "Guías de Vida" };

export default function GuidesPage() {
  return (
    <BannerPage title="Guías De Vida" image="/images/banners/guias.png">
      <Container className="mt-12 lg:mt-36">
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-20 xl:gap-x-18 xl:gap-y-32">
          {stages.map((stage) => (
            <li key={stage.slug}>
              <StageCard stage={stage} />
            </li>
          ))}
        </ul>
      </Container>
    </BannerPage>
  );
}
