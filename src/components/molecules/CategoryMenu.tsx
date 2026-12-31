"use client";

import { useEffect, useRef, useState } from "react";
import { FaCheck, FaChevronDown } from "react-icons/fa";

interface CategoryMenuProps {
  options: { value: string; label: string }[];
  selected: string;
  onSelect: (value: string) => void;
}

export function CategoryMenu({ options, selected, onSelect }: CategoryMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function closeFromOutside(event: PointerEvent) {
      if (!menu.current?.contains(event.target as Node)) setIsOpen(false);
    }
    function closeWithEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      toggle.current?.focus();
    }
    document.addEventListener("pointerdown", closeFromOutside);
    document.addEventListener("keydown", closeWithEscape);
    return () => {
      document.removeEventListener("pointerdown", closeFromOutside);
      document.removeEventListener("keydown", closeWithEscape);
    };
  }, [isOpen]);

  const current = options.find(({ value }) => value === selected);

  return (
    <div ref={menu} className="relative w-full max-w-md">
      <button
        ref={toggle}
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="flex min-h-12 items-center gap-4 text-left font-heading text-subtitle"
      >
        {selected && current ? current.label : "Selecciona Una Categoría"}
        <FaChevronDown
          aria-hidden
          className={`size-4 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen && (
        <ul className="absolute z-10 mt-2 max-h-96 w-full overflow-y-auto rounded-menu border border-ink bg-surface px-6 py-3 font-heading text-lg lg:text-xl">
          {options.map(({ value, label }) => (
            <li key={value} className="border-b border-line last:border-0">
              <button
                type="button"
                aria-pressed={value === selected}
                onClick={() => {
                  onSelect(value);
                  setIsOpen(false);
                  toggle.current?.focus();
                }}
                className="flex min-h-11 w-full items-center justify-between text-left hover:underline"
              >
                {label}
                {value === selected && <FaCheck aria-hidden className="size-3.5" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
