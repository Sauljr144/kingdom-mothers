export interface Lesson {
  slug: string;
  number: number;
  title: string;
  summary: string;
  image: string;
  purpose: string;
  /** Bible verse or quotation the lesson is built on, one entry per paragraph. */
  keyPassage: string[];
  keyPoints: string[];
}

export interface Stage {
  slug: string;
  name: string;
  image: string;
  /** Background class for the card footer; colors live in theme.css. */
  tintClass: string;
  headline: string;
  description: string[];
  lessons: Lesson[];
}

export type ResourceType = "video" | "document" | "audio";

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: ResourceType;
  stageSlug: string;
  lessonSlug: string;
}

export interface Seminar {
  title: string;
  poster: string;
  /** Read by screen readers, since the details are part of the poster image. */
  posterDescription: string;
  href: string;
}

export interface Comment {
  id: string;
  author: string;
  date: string;
  message: string;
  replies: Comment[];
}
