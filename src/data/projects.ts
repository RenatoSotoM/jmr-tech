export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  url: string;
  image?: string;
  testimonial?: {
    quote: string;
    author: string;
  };
}

export const PROJECTS: Project[] = [
  {
    id: "myc-limpieza",
    title: "MyC Productos de Limpieza",
    category: "Catálogo Web + Carrito WhatsApp",
    description:
      "Tienda catálogo estática pensada para celular y PC. Los clientes eligen sus productos, arman el carrito y envían el pedido listo directo al WhatsApp del negocio, sin comisiones ni pasarelas de pago.",
    features: [
      "Catálogo con precios en CLP y filtros rápidos",
      "Carrito persistente con opción de efectivo o transferencia",
      "Pedido armado automático directo a WhatsApp",
    ],
    url: "https://myc-limpieza.vercel.app/",
    image: "/myc-limpieza-hogar.png",
    testimonial: {
      quote:
        "Ahora es mucho más organizado para los clientes y sus pedidos, ayudó bastante.",
      author: "MyC Productos de Limpieza",
    },
  },
];
