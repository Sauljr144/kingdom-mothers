import type { Resource, ResourceType } from "@/types/content";
import { stages } from "./stages";

/* DUMMY DATA: three sample resources for each stage, linked to its first lessons. */
const samples: { type: ResourceType; label: string }[] = [
  { type: "video", label: "Video" },
  { type: "document", label: "Hoja de trabajo" },
  { type: "audio", label: "Audio devocional" },
];

export const resources: Resource[] = stages.flatMap((stage) =>
  samples.map(({ type, label }, index) => ({
    id: `${stage.slug}-${type}`,
    title: `${label}: ${stage.lessons[index].title}`,
    description: `Recurso de ejemplo para la etapa «${stage.name}». Aquí irá una breve descripción de su contenido.`,
    type,
    stageSlug: stage.slug,
    lessonSlug: stage.lessons[index].slug,
  })),
);
