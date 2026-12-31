/** Site-wide names and links. Replace the placeholder links before launch. */
export const siteConfig = {
  name: "Madres del Reino",
  tagline:
    "Apoyando a las madres en cada etapa de la vida con fe, sabiduría y comunidad.",
  copyright: "Copyright © 2025 Madres del Reino. Todos los derechos reservados.",
  navigation: [
    { label: "Acerca", href: "/acerca" },
    { label: "Seminarios", href: "/#seminarios" },
    { label: "Guías de vida", href: "/guias" },
    { label: "Recursos", href: "/recursos" },
    { label: "Comunidad", href: "/#comunidad" },
  ],
  // Placeholders: the design does not include the real accounts.
  social: {
    youtube: "https://www.youtube.com/",
    instagram: "https://www.instagram.com/",
    whatsapp: "https://www.whatsapp.com/",
  },
} as const;
