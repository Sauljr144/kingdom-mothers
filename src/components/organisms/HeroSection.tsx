import Image from "next/image";
import { ButtonLink } from "@/components/atoms/Button";
import { Heading } from "@/components/atoms/Heading";

export function HeroSection() {
  return (
    <section className="relative mx-auto max-w-site overflow-hidden lg:aspect-1728/1060">
      <div className="relative z-10 px-5 pt-12 sm:px-8 lg:pt-[7%] lg:pl-[5%]">
        <Heading level={1} size="display">
          <span className="block">Formando Corazones</span>{" "}
          <span className="block">Edificando Hogares</span>{" "}
          <span className="block">Preparando Generaciones</span>
        </Heading>
        <ButtonLink href="/recursos" className="mt-8 lg:mt-[4.5%]">
          Ver Recursos
        </ButtonLink>
      </div>
      {/* Phones zoom in on the mother and child; desktop shows the full scene. */}
      <div className="relative -mt-16 aspect-square sm:aspect-3/2 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:aspect-video">
        <Image
          src="/images/home/hero.png"
          alt="Ilustración en acuarela de una madre caminando de la mano con su hija entre colinas verdes"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1024px) 100vw, 180vw"
          className="object-cover object-[52%_bottom]"
        />
      </div>
    </section>
  );
}
