export type PlanId =
  | "landing"
  | "catalogo"
  | "emprende"
  | "completo"
  | "cotizaciones"
  | "llavero";

export interface Plan {
  id: PlanId;
  name: string;
  basePrice: number;
  desde?: boolean;
  suffix: string;
  description: string;
  receiptDescription: string;
  highlight: boolean;
  items: string[];
  modalButtonLabel: string;
}

export const PLANS: Plan[] = [
  {
    id: "landing",
    name: "Landing Simple",
    basePrice: 39990,
    suffix: "CLP · pago único",
    description: "Página informativa de una vista, rápida y adaptable a celular.",
    receiptDescription:
      "Página informativa de una vista, rápida y adaptable a celular, con botones directos a WhatsApp.",
    highlight: false,
    items: [
      "Diseño adaptable a celular y PC",
      "Presentación, servicios y contacto",
      "Botones directos a WhatsApp",
    ],
    modalButtonLabel: "Ver condiciones",
  },
  {
    id: "catalogo",
    name: "Web Catálogo",
    basePrice: 44990,
    suffix: "CLP · pago único",
    description: "Catálogo completo con carrito y pedidos directo a WhatsApp.",
    receiptDescription:
      "Catálogo completo con carrito de compras y envío de pedidos directo a WhatsApp, sin comisiones.",
    highlight: false,
    items: [
      "Diseño adaptable a celular y PC",
      "Catálogo con carrito directo a WhatsApp",
      "Sin comisiones por venta ni mensualidades",
    ],
    modalButtonLabel: "Ver condiciones",
  },
  {
    id: "emprende",
    name: "Modelo Emprende",
    basePrice: 64990,
    suffix: "CLP · primer año",
    description:
      "Incluye todo lo anterior + dominio .cl por el primer año a tu nombre.",
    receiptDescription:
      "Web Catálogo con carrito a WhatsApp más dominio .cl registrado a tu nombre por el primer año.",
    highlight: true,
    items: [
      "Todo lo incluido en Web Catálogo",
      "Dominio .cl por el primer año a tu nombre",
      "Renovación anual posterior directa por el cliente",
    ],
    modalButtonLabel: "Ver condiciones",
  },
  {
    id: "completo",
    name: "Paquete Completo",
    basePrice: 89990,
    suffix: "CLP · pago único",
    description:
      "Incluye dominio .cl por 1 año + panel de control para productos, stock y precios.",
    receiptDescription:
      "Todo lo del Modelo Emprende (dominio .cl 1er año a tu nombre) más panel de control para productos, stock y precios.",
    highlight: false,
    items: [
      "Todo lo anterior + dominio .cl (1er año)",
      "Panel de control para añadir productos",
      "Control de stock y actualización de precios",
    ],
    modalButtonLabel: "Ver condiciones",
  },
  {
    id: "cotizaciones",
    name: "Generador de Cotizaciones (5 Plantillas)",
    basePrice: 29990,
    suffix: "CLP · pago único",
    description:
      "App PWA instalable (sin internet) con 5 plantillas A4 y exportación en PDF de alta nitidez.",
    receiptDescription:
      "Generador de Cotizaciones PWA instalable personalizado con tu logo, 5 plantillas A4 y exportación en PDF de alta nitidez.",
    highlight: false,
    items: [
      "5 plantillas A4 distintas según rubro",
      "App PWA instalable (funciona sin internet)",
      "Exportación en PDF de alta nitidez",
    ],
    modalButtonLabel: "Ver condiciones",
  },
  {
    id: "llavero",
    name: "Llavero NFC Personalizado",
    basePrice: 2490,
    suffix: "CLP · $2.490 c/u (3x $6.990)",
    description:
      "Llavero con chip NFC integrado hecho a pedido. Diseño exterior y contenido digital a elección del cliente.",
    receiptDescription:
      "Llavero físico con chip NFC programado a pedido (Android y iPhone, sin apps), con enlace único privado y diseño/contenido digital a elección del cliente.",
    highlight: false,
    items: [
      "Llavero físico con chip NFC programado a pedido",
      "Diseño exterior y contenido digital a elección",
      "Enlace único y privado sin anuncios",
    ],
    modalButtonLabel: "Ver condiciones",
  },
];
