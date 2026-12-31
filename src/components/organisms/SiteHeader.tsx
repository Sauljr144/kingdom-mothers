"use client";

import Link from "next/link";
import { useState } from "react";
import { IoMenu, IoCloseOutline } from 'react-icons/io5';
import { IconButton } from "@/components/atoms/IconButton";
import { Logo } from "@/components/atoms/Logo";
import { SearchBar } from "@/components/molecules/SearchBar";
import { siteConfig } from "@/config/site";

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className="sticky top-0 z-30  bg-page"
      onKeyDown={(event) => event.key === "Escape" && closeMenu()}
    >
      <div className="mx-auto flex  max-w-site items-center justify-between gap-6 py-2 px-4">
        <Link href="/" onClick={closeMenu} className="flex shrink-0 items-center gap-3">
          <Logo />
          <span className="font-heading text-xl font-bold 2xl:text-2xl">
            {siteConfig.name}
          </span>
        </Link>

        <SearchBar className="hidden max-w-104 flex-1 xl:flex" />

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex gap-6 text-lg font-medium 2xl:gap-10 ">
            {siteConfig.navigation.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="py-3 underline-offset-8 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <IconButton
          label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="xl:hidden"
        >
          {isMenuOpen ? (
            <IoCloseOutline className='text-3xl' />
          ) : (
            <IoMenu className='text-3xl' />
          )}
        </IconButton>
      </div>

      <div
        id="mobile-menu"
        hidden={!isMenuOpen}
        onSubmit={closeMenu}
        className="px-5 pb-6 sm:px-8 xl:hidden"
      >
        <SearchBar />
        <nav aria-label="Menú móvil" className="mt-3">
          <ul className="text-md font-medium">
            {siteConfig.navigation.map(({ label, href }) => (
              <li key={href} className="border-b border-line last:border-0">
                <Link href={href} onClick={closeMenu} className="block py-4">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
