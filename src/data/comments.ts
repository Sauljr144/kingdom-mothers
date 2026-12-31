import type { Comment } from "@/types/content";

const message =
  "Lorem ipsum dolor sit amet consectetur. Elementum posuere ac eu nibh tempus duis amet. Malesuada non volutpat elementum amet ultrices imperdiet sed maecenas. Nulla pellentesque tortor magna tortor eget nunc leo. Sagittis nam viverra in nibh purus.";

/* DUMMY DATA: shown under every lesson. */
export const sampleComments: Comment[] = [
  { id: "sample-1", author: "Jane", date: "10 de enero de 2026, 5:30 p. m.", message, replies: [] },
  { id: "sample-2", author: "Jane", date: "10 de enero de 2026, 5:30 p. m.", message, replies: [] },
];
