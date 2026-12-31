import type { Metadata } from "next";
import { Container } from "@/components/atoms/Container";
import { MessageCard } from "@/components/molecules/MessageCard";
import { OurStory } from "@/components/organisms/OurStory";
import { BannerPage } from "@/components/templates/BannerPage";
import { mission, vision } from "@/data/about";

export const metadata: Metadata = { title: "Acerca de Nosotros" };

export default function AboutPage() {
  return (
    <BannerPage title="Acerca de Nosotros" image="/images/banners/acerca.png">
      <Container className="mt-12 space-y-8 lg:mt-32 lg:space-y-20">
        <MessageCard title="Misión" message={mission} image="/images/about/mision.png" titleSide="right" />
        <MessageCard title="Visión" message={vision} image="/images/about/vision.png" titleSide="left" />
      </Container>
      <OurStory />
    </BannerPage>
  );
}
