export const WHATSAPP_NUMBER = "56937419552";

export const HOME_NAV_SECTIONS = [
  { id: "soluciones", label: "Soluciones" },
  { id: "nosotros", label: "Nosotros" },
  { id: "clientes", label: "Reseñas" },
] as const;

export type AreaId = "inicio" | "web" | "herramientas";
export type ProductCategory = "web" | "herramientas";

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
  bulkPrice?: number;
  bulkMinQty?: number;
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
      "Generador de cotizaciones con 5 plantillas A4 en PDF, Excel y Word.",
    image: "/areas/herramientas-pyme.png",
    imageAlt:
      "Generador de cotizaciones A4 para pymes en formatos PDF, Excel y Word",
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
      "Exporta en PDF (.pdf), Excel (.xlsx) y Word (.docx). Cálculo automático de subtotal, IVA 19% opcional, total CLP, folio único y datos de empresa en localStorage.",
    unitPrice: 29990,
    badge: "PDF · Excel · Word",
  },
];

export const ALL_CATALOG_ITEMS: CatalogItem[] = [
  ...WEB_PLANS,
  ...TOOL_PRODUCTS,
];

export function formatCLP(amount: number): string {
  return `$${amount.toLocaleString("es-CL")} CLP`;
}

export function buildWhatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
