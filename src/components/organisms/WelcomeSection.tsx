import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { siteConfig } from "@/config/site";

export function WelcomeSection() {
  return (
    <Container className="py-16 text-center lg:py-28">
      <Heading size="display">{siteConfig.name}</Heading>
      <p className="mx-auto mt-4 max-w-[75rem] text-lead font-light text-pretty">
        Madres del Reino es un espacio dedicado a equipar y acompañar a las
        madres en cada etapa de su vida y su familia. Aquí encontrarás recursos
        prácticos, guías bíblicas y seminarios diseñados para fortalecer tu
        relación de pareja, criar con propósito y vivir tu llamado en plenitud.
      </p>
    </Container>
  );
}
