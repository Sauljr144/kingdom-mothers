"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { CategoryMenu } from "@/components/molecules/CategoryMenu";
import { ResourceRow } from "@/components/molecules/ResourceRow";
import type { Resource } from "@/types/content";

interface ResourceLibraryProps {
  resources: Resource[];
  categories: { value: string; label: string }[];
}

/** The chosen category lives in the address, so a filtered list can be shared. */
export function ResourceLibrary({ resources, categories }: ResourceLibraryProps) {
  const router = useRouter();
  const requested = useSearchParams().get("categoria");
  const selected = categories.some(({ value }) => value === requested)
    ? (requested ?? "")
    : "";
  const visible = selected
    ? resources.filter(({ stageSlug }) => stageSlug === selected)
    : resources;

  return (
    <>
      <CategoryMenu
        options={[{ value: "", label: "Todas las categorías" }, ...categories]}
        selected={selected}
        onSelect={(value) =>
          router.replace(value ? `/recursos?categoria=${value}` : "/recursos", {
            scroll: false,
          })
        }
      />
      <p role="status" className="mt-2 text-ink-soft">
        {visible.length} recursos
      </p>
      <ul className="mt-8 space-y-5 lg:space-y-9">
        {visible.map((resource) => (
          <li key={resource.id}>
            <ResourceRow resource={resource} />
          </li>
        ))}
      </ul>
    </>
  );
}
