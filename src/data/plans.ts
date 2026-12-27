export type PlanId = "landing" | "emprende" | "negocio" | "sistema";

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
    basePrice: 80000,
    suffix: "CLP · pago único",
    description: "Página informativa de una sola vista para presentar tu negocio.",
    receiptDescription:
      "Página informativa de una sola vista, adaptable a celular y PC, con botones directos a WhatsApp e Instagram.",
    highlight: false,
    items: [
      "Diseño adaptable a celular y PC",
      "Presentación, servicios y contacto",
      "Botones directos a WhatsApp e Instagram",
      "Sin carrito ni dominio propio",
    ],
    modalButtonLabel: "Ver condiciones",
  },
  {
    id: "emprende",
    name: "Plan Emprende (WSP)",
    basePrice: 100000,
    suffix: "CLP · pago único",
    description: "Ideal para pymes que venden directo por Instagram o WhatsApp.",
    receiptDescription:
      "Catálogo web con carrito y pedido directo a WhatsApp, sin comisiones ni mensualidades.",
    highlight: false,
    items: [
      "Diseño adaptable a celular y PC",
      "Catálogo con carrito directo a WhatsApp",
      "Sin comisiones por venta ni mensualidades",
      "Publicación lista en internet",
    ],
    modalButtonLabel: "Ver simulador",
  },
  {
    id: "negocio",
    name: "Plan Negocio (.cl)",
    basePrice: 120000,
    suffix: "CLP · primer año",
    description: "Catálogo con carrito a WhatsApp y dirección propia para tu marca.",
    receiptDescription:
      "Todo lo del Plan Emprende más configuración de dominio .cl a tu nombre (primer año) y soporte inicial.",
    highlight: true,
    items: [
      "Todo lo incluido en Plan Emprende",
      "Dominio .cl registrado a tu nombre",
      "Renovación anual posterior a tu nombre",
      "Soporte inicial post-publicación",
    ],
    modalButtonLabel: "Ver condiciones",
  },
  {
    id: "sistema",
    name: "Plan Sistema Completo",
    basePrice: 180000,
    desde: true,
    suffix: "CLP · según alcance",
    description: "Para negocios con cuentas, base de datos o gestión interna.",
    receiptDescription:
      "Desarrollo web a medida con dominio .cl, cuentas de usuario, base de datos o panel de gestión según alcance.",
    highlight: false,
    items: [
      "Todo lo anterior + dominio .cl",
      "Inicio de sesión y cuentas de usuario",
      "Panel para productos, stock o pedidos",
      "Integraciones a medida",
    ],
    modalButtonLabel: "Ver condiciones",
  },
];
