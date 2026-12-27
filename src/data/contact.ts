export const CONTACT = {
  whatsappNumber: "56937419552",
  whatsappMessage: "Hola JMR Tech, me interesa cotizar una página.",
  email: "jmrtech.cl@gmail.com",
  instagramHandle: "@jmrtech.cl",
  instagramUrl: "https://instagram.com/jmrtech.cl",
} as const;

export const NAV_LINKS = [
  { label: "Planes", href: "#planes" },
  { label: "Simulador", href: "#simulador" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "FAQ", href: "#faq" },
  { label: "Condiciones", href: "#condiciones" },
] as const;

export function buildWhatsappUrl(message: string = CONTACT.whatsappMessage): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
