"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ButtonLink } from "@/components/atoms/Button";

export interface SearchEntry {
  title: string;
  kind: string;
  href: string;
}

/** Lets "guia" match "Guía" by ignoring accents and capital letters. */
function normalize(text: string) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function SearchResults({ entries }: { entries: SearchEntry[] }) {
  const query = useSearchParams().get("q")?.trim() ?? "";
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const results = words.length
    ? entries.filter((entry) => {
        const text = normalize(`${entry.title} ${entry.kind}`);
        return words.every((word) => text.includes(word));
      })
    : [];

  return (
    <>
      <p role="status" className="text-copy break-words">
        {query
          ? `${results.length} ${results.length === 1 ? "resultado" : "resultados"} para «${query}»`
          : "Escribe una palabra en el buscador para comenzar."}
      </p>
      {results.length > 0 ? (
        <ul className="mt-8 space-y-4">
          {results.map(({ title, kind, href }) => (
            <li key={`${kind}-${title}-${href}`}>
              <Link
                href={href}
                className="block rounded-card bg-surface-row px-6 py-5 transition-shadow hover:shadow-lg lg:px-10"
              >
                <span className="block text-sm text-ink-soft">{kind}</span>
                <span className="text-lg font-semibold lg:text-2xl">{title}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <ButtonLink href="/guias" className="mt-8">Explorar las guías</ButtonLink>
      )}
    </>
  );
}
