export interface Plan {
  name: string;
  basePrice: number;
  desde?: boolean;
  suffix: string;
  description: string;
  highlight: boolean;
  items: string[];
  cta: string;
}

export const PLANS: Plan[] = [
  {
    name: "Landing Simple",
    basePrice: 80000,
    suffix: "CLP · pago único",
    description: "Página informativa de una sola vista para presentar tu negocio.",
    highlight: false,
    items: [
      "Diseño adaptable a celular y PC",
      "Presentación, servicios, galería breve y contacto",
      "Botones directos a WhatsApp e Instagram",
      "Sin carrito, sin base de datos ni dominio propio",
    ],
    cta: "Cotizar Landing Simple",
  },
  {
    name: "Plan Emprende (WSP)",
    basePrice: 100000,
    suffix: "CLP · pago único",
    description: "Ideal para pymes que venden directo por Instagram o WhatsApp.",
    highlight: false,
    items: [
      "Diseño adaptable a celular y PC",
      "Catálogo con carrito y pedido directo a WhatsApp",
      "Sin comisiones por venta ni mensualidades",
      "Publicación lista en internet (sin dominio propio)",
    ],
    cta: "Cotizar Plan Emprende",
  },
  {
    name: "Plan Negocio (.cl)",
    basePrice: 120000,
    suffix: "CLP · primer año",
    description: "Catálogo con carrito a WhatsApp y dirección propia para tu marca.",
    highlight: true,
    items: [
      "Todo lo incluido en Plan Emprende",
      "Configuración de dominio .cl a tu nombre",
      "Renovación anual posterior a tu nombre",
      "Soporte inicial post-publicación",
    ],
    cta: "Cotizar Plan Negocio",
  },
  {
    name: "Plan Sistema Completo",
    basePrice: 180000,
    desde: true,
    suffix: "CLP · según alcance",
    description: "Para negocios que necesitan cuentas, base de datos o gestión interna.",
    highlight: false,
    items: [
      "Todo lo anterior + dominio .cl",
      "Inicio de sesión y cuentas de usuario",
      "Panel para gestionar productos, stock o pedidos",
      "Integraciones a medida (correos, reportes, etc.)",
    ],
    cta: "Cotizar a medida",
  },
];
