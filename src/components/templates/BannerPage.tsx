import type { ComponentProps, ReactNode } from "react";
import { PageBanner } from "@/components/molecules/PageBanner";

/** Shared layout for every inner page: a watercolor banner, then the content. */
export function BannerPage({
  children,
  ...banner
}: ComponentProps<typeof PageBanner> & { children: ReactNode }) {
  return (
    <main>
      <PageBanner {...banner} />
      {children}
    </main>
  );
}
