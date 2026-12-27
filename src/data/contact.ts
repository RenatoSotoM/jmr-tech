export const CONTACT = {
  whatsappNumber: "56937419552",
  whatsappMessage: "Hola JMR Tech, me interesa cotizar una página.",
  email: "jmrtech.cl@gmail.com",
  instagramStatus: "Disponible",
  instagramHandle: "@jmrtech.cl",
  instagramUrl: "https://instagram.com/jmrtech.cl",
  personalInstagramHandle: "@_m.i.n.i_s.o.t.o_",
  personalInstagramUrl: "https://instagram.com/_m.i.n.i_s.o.t.o_",
} as const;

export function buildWhatsappUrl(message: string = CONTACT.whatsappMessage): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
