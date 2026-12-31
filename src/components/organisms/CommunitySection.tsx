import Image from "next/image";
import { Heading } from "@/components/atoms/Heading";
import { siteConfig } from "@/config/site";

export function CommunitySection() {
  return (
    <section
      id="comunidad"
      className="relative mx-auto mt-16 min-h-216 max-w-site overflow-hidden rounded-card lg:mt-28 lg:aspect-1728/971 lg:min-h-0"
    >
      <Image
        src="/images/home/community.png"
        alt="Ilustración de cinco mujeres con sombrero, abrazadas y de espaldas"
        fill
        sizes="(min-width: 1024px) 100vw, 1420px"
        className="object-cover object-[52%_bottom]"
      />
      <div className="relative px-5 pt-10 sm:px-8 lg:pt-[7%] lg:pl-[5%]">
        {/* <Heading size="display" className="max-w-232">
          <span className="block">Únete a la Comunidad</span>{" "}
          Un Espacio Para Las Madres Que Edifican Para El Cielo.
        </Heading> */}
        <h1 className="font-heading font-semibold text-4xl lg:text-6xl">
        <span className="block">Únete a la Comunidad</span>{" "}
        <span className="block">Un Espacio Para Las Madres </span>{" "}
        Que Edifican Para El Cielo.
        </h1>
        <p className="mt-5 max-w-208 text-copy">
          Nuestra comunidad de WhatsApp es un rincón donde nuestras historias,
          preguntas y oraciones se unen para fortalecernos y crecer como mujeres
          y madres del Reino.
        </p>
        <a
          href={siteConfig.social.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="mt-7 inline-flex min-h-12 items-center rounded-card bg-accent px-8 py-4 text-lg font-medium transition-colors hover:bg-accent-hover lg:text-xl"
        >
          Únete Hoy
          <span className="sr-only"> (abre WhatsApp en otra pestaña)</span>
        </a>
      </div>
    </section>
  );
}
