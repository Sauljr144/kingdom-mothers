import { FaInstagram, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { siteConfig } from "@/config/site";

const links = [
  { label: "YouTube", href: siteConfig.social.youtube, Icon: FaYoutube },
  { label: "Instagram", href: siteConfig.social.instagram, Icon: FaInstagram },
  { label: "WhatsApp", href: siteConfig.social.whatsapp, Icon: FaWhatsapp },
];

export function SocialLinks() {
  return (
    <ul className="flex gap-1">
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${label} (abre en otra pestaña)`}
            className="flex size-11 items-center justify-center rounded-full hover:bg-secondary"
          >
            <Icon aria-hidden className="size-8" />
          </a>
        </li>
      ))}
    </ul>
  );
}
