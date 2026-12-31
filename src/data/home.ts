import type { Seminar } from "@/types/content";
import { lessonPath } from "./stages";

export const seminars: Seminar[] = [
  {
    title: "Sexualidad Sana",
    poster: "/images/seminars/sexualidad-sana.jpg",
    posterDescription:
      "Seminario Sexualidad Sana, 15 de enero de 2026 a las 16:00, vía Zoom",
    href: lessonPath("la-pareja", "sexualidad-sana"),
  },
  {
    title: "Tamaño de la Familia",
    poster: "/images/seminars/tamano-de-la-familia.jpg",
    posterDescription:
      "Seminario Tamaño de la Familia, 15 de enero de 2026 a las 16:00, vía Zoom",
    href: lessonPath("la-pareja", "tamano-de-la-familia"),
  },
  {
    title: "Decisiones importantes antes de concebir",
    poster: "/images/seminars/decisiones-antes-de-concebir.jpg",
    posterDescription:
      "Seminario Decisiones importantes antes de concebir, 15 de enero de 2026 a las 16:00, vía Zoom",
    href: lessonPath("la-pareja", "decisiones-importantes-antes-de-concebir"),
  },
];

export const topics = [
  {
    title: "Guías",
    image: "/images/home/card-guias.png",
    description:
      "Lecciones organizadas por etapa, desde la vida en pareja hasta la edad adulta de los hijos.",
    href: "/guias",
  },
  {
    title: "Seminarios",
    image: "/images/home/card-seminarios.png",
    description:
      "Encuentros en vivo para aprender juntas, hacer preguntas y crecer en familia.",
    href: "/#seminarios",
  },
  {
    title: "Comunidad",
    image: "/images/home/card-comunidad.png",
    description:
      "Un grupo de madres que comparten historias, preguntas y oraciones.",
    href: "/#comunidad",
  },
  {
    title: "Recursos",
    image: "/images/home/card-recursos.png",
    description:
      "Videos, hojas de trabajo y audios para acompañar cada lección en casa.",
    href: "/recursos",
  },
];
