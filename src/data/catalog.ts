export const WHATSAPP_NUMBER = "56937419552";

export const HOME_NAV_SECTIONS = [
  { id: "soluciones", label: "Soluciones" },
  { id: "nosotros", label: "Nosotros" },
  { id: "clientes", label: "Reseñas" },
] as const;

export type AreaId = "inicio" | "web" | "herramientas" | "llaveros";
export type ProductCategory = "web" | "herramientas" | "llaveros";

export interface AreaCard {
  id: Exclude<AreaId, "inicio">;
  title: string;
  slogan: string;
  image: string;
  imageAlt: string;
  outOfStock?: boolean;
}

export interface CatalogItem {
  id: string;
  category: ProductCategory;
  name: string;
  description: string;
  unitPrice: number;
  compareAtPrice?: number;
  bulkPrice?: number;
  bulkMinQty?: number;
  bulkTotalForMinQty?: number;
  stock?: number;
  badge?: string;
}

export const AREA_CARDS: AreaCard[] = [
  {
    id: "web",
    title: "Sitios Web",
    slogan:
      "Tiendas, catálogos y landings rápidas para vender 24/7 sin comisiones.",
    image: "/areas/sitios-web.png",
    imageAlt: "Desarrollo de sitios web y catálogos online para pymes en Chile",
  },
  {
    id: "herramientas",
    title: "Herramientas Pyme",
    slogan:
      "App PWA instalable (sin internet) con 5 plantillas A4 y exportación en PDF de alta nitidez.",
    image: "/areas/herramientas-pyme.png",
    imageAlt:
      "Generador de cotizaciones PWA instalable con 5 plantillas A4 en PDF de alta nitidez",
  },
  {
    id: "llaveros",
    title: "Llaveros NFC",
    slogan:
      "El NFC funciona con lo que tú quieras y se hace a pedido. Desde $2.990 c/u o 3 por $7.990.",
    image: "/areas/llaveros.png",
    imageAlt: "Llavero NFC personalizado hecho a pedido",
  },
];

export const WEB_STEPS = [
  { step: "1", text: "Nos cuentas tu idea" },
  { step: "2", text: "Armamos tu web" },
  { step: "3", text: "Empiezas a vender" },
] as const;

export const WEB_PLANS: CatalogItem[] = [
  {
    id: "web-landing-simple",
    category: "web",
    name: "Landing Simple",
    description: "Página informativa de una vista, rápida y adaptable a celular.",
    unitPrice: 39990,
    badge: "Precio de lanzamiento",
  },
  {
    id: "web-catalogo",
    category: "web",
    name: "Web Catálogo",
    description: "Catálogo completo con carrito y pedidos directo a WhatsApp.",
    unitPrice: 44990,
    badge: "Precio de lanzamiento",
  },
  {
    id: "web-modelo-emprende",
    category: "web",
    name: "Modelo Emprende",
    description:
      "Incluye todo lo anterior + dominio .cl por el primer año a tu nombre (los próximos años los pagas tú directamente).",
    unitPrice: 64990,
    badge: "Precio de lanzamiento",
  },
  {
    id: "web-paquete-completo",
    category: "web",
    name: "Paquete Completo",
    description:
      "Incluye todo lo anterior (dominio .cl por 1 año a tu nombre) + panel de control para añadir productos, controlar stock y actualizar precios.",
    unitPrice: 89990,
    badge: "Precio de lanzamiento",
  },
];

export const TOOL_PRODUCTS: CatalogItem[] = [
  {
    id: "tool-cotizaciones",
    category: "herramientas",
    name: "Generador de Cotizaciones (5 Plantillas)",
    description:
      "App PWA instalable que funciona sin internet. Incluye 5 plantillas A4, exportación en PDF de alta nitidez, subtotal, IVA 19% opcional, folio único y datos de empresa en localStorage.",
    unitPrice: 29990,
    badge: "PWA · Solo PDF",
  },
];

export const LLAVERO_PRODUCTS: CatalogItem[] = [
  {
    id: "llavero-nfc",
    category: "llaveros",
    name: "Llavero NFC Personalizado",
    description:
      "El NFC funciona con lo que tú quieras y se hace a pedido. Tanto el diseño exterior como el contenido que abre al acercarlo al celular (carta digital, dedicatoria, fotos, enlaces o música) quedan 100% a tu elección.",
    unitPrice: 2990,
    bulkPrice: 2663,
    bulkMinQty: 3,
    bulkTotalForMinQty: 7990,
    badge: "A pedido · 3x $7.990",
  },
];

export const ALL_CATALOG_ITEMS: CatalogItem[] = [
  ...WEB_PLANS,
  ...TOOL_PRODUCTS,
  ...LLAVERO_PRODUCTS,
];

export function formatCLP(amount: number): string {
  return `$${amount.toLocaleString("es-CL")} CLP`;
}

export function buildWhatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
