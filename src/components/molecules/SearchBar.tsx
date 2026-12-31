import Form from "next/form";
import { FaSearch } from "react-icons/fa";

export function SearchBar({ className = "" }: { className?: string }) {
  return (
    <Form
      action="/buscar"
      role="search"
      className={`flex items-center rounded-card border border-outline bg-page pr-5 ${className}`}
    >
      <button
        type="submit"
        aria-label="Buscar"
        className="flex h-11 items-center rounded-l-card pr-3 pl-5 text-ink-muted"
      >
        <FaSearch aria-hidden className="size-3.5" />
      </button>
      <input
        type="search"
        name="q"
        required
        aria-label="Buscar en el sitio"
        placeholder="Buscar"
        className="h-11 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-ink-muted placeholder:text-sm lg:placeholder:text-base"
      />
    </Form>
  );
}
