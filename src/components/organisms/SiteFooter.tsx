import Link from "next/link";
import { Logo } from "@/components/atoms/Logo";
import { SocialLinks } from "@/components/molecules/SocialLinks";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 rounded-t-card bg-surface-footer lg:mt-36">
      <div className="mx-auto grid max-w-site gap-10 px-5 py-10 text-center sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:px-14">
        <nav aria-label="Enlaces rápidos" className="order-2 lg:order-1 lg:text-left">
          <h2 className="text-xl">Enlaces rápidos</h2>
          <ul className="mt-2">
            {siteConfig.navigation.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="inline-block py-2 text-sm hover:underline lg:py-1">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="order-1 flex flex-col items-center lg:order-2">
          <Logo className="size-16" />
          <p className="mt-2 font-heading text-xl">{siteConfig.name}</p>
          <p className="mt-1 max-w-3xl font-heading text-lg lg:text-xl">
            {siteConfig.tagline}
          </p>
        </div>

        <div className="order-3 flex flex-col items-center lg:items-end">
          <h2 className="text-xl">Síguenos</h2>
          <div className="mt-2">
            <SocialLinks />
          </div>
        </div>
        <p className="order-4 text-sm lg:col-span-3">{siteConfig.copyright}</p>
      </div>
    </footer>
  );
}
