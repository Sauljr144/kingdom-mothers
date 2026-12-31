import Image from "next/image";

export function QuoteSection() {
  return (
    <section className="relative mx-auto flex max-w-[88rem] items-center justify-center overflow-hidden px-5 py-20 sm:px-8 lg:aspect-video lg:py-0">
      <Image
        src="/images/home/quote-watercolor.png"
        alt=""
        fill
        sizes="(min-width: 1024px) 1404px, 180vw"
        className="object-cover"
      />
      <figure className="relative text-center font-heading text-[clamp(1.25rem,0.9rem+1.45vw,2.5rem)] leading-snug font-semibold italic">
        <blockquote className="text-pretty">
          El Señor tiene una obra tanto para las mujeres como para los hombres.
          Pueden hacer en las familias una obra que los hombres no pueden hacer,
          una obra que llega hasta la vida íntima. Pueden acercarse al corazón de
          aquellas personas a las cuales los hombres no pueden llegar. Se
          necesita su obra.
        </blockquote>
        <figcaption>El Ministerio de la Bondad p. 151</figcaption>
      </figure>
    </section>
  );
}
