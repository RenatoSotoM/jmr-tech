import {
  Clock,
  MessageCircle,
  RefreshCw,
  Rocket,
  type LucideIcon,
} from "lucide-react";

export interface ProcessStep {
  step: string;
  icon: LucideIcon;
  title: string;
  description: string;
  details: string;
  points: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    icon: MessageCircle,
    title: "Me cuentas tu negocio",
    description:
      "Conversamos por WhatsApp qué productos o servicios vendes, tus colores, logo y qué plan se adapta mejor a ti.",
    details:
      "No necesitas tener todo listo ni saber de programación. Con una conversación breve definimos la estructura de tu página, qué secciones conviene incluir y el plan exacto según tu presupuesto.",
    points: [
      "Nombre del negocio, logo (si tienes) y tus colores",
      "Fotos, precios y descripción breve de lo que vendes",
      "Tu número de WhatsApp e Instagram para recibir pedidos",
    ],
  },
  {
    step: "02",
    icon: Clock,
    title: "Desarrollo ágil",
    description:
      "Armo tu página según el alcance acordado y la agenda disponible. El plazo exacto te lo confirmo al cotizar.",
    details:
      "Construyo el sitio optimizado para que cargue rápido en celular y PC. Te comparto un enlace de vista previa para que veas el avance real antes de publicarla definitivamente.",
    points: [
      "Diseño limpio y adaptable a cualquier pantalla",
      "Configuración de carrito o botones directos a WhatsApp",
      "Pruebas de velocidad y enlaces antes de tu revisión",
    ],
  },
  {
    step: "03",
    icon: RefreshCw,
    title: "Cambios sin límite",
    description:
      "La revisas con calma y ajustamos textos, fotos, precios o diseño todas las veces que quieras hasta la entrega final.",
    details:
      "Puedes probar la página como si fueras uno de tus clientes y decirme cualquier ajuste que necesites. Iteramos hasta que te sientas 100% conforme con el resultado.",
    points: [
      "Ajustes de textos, precios y orden de productos",
      "Cambios de fotos, colores o tipografías",
      "Revisión final en celular antes de salir en vivo",
    ],
  },
  {
    step: "04",
    icon: Rocket,
    title: "Entrega o avances semanales",
    description:
      "Se publica lista para vender. Si tu proyecto es un sistema más grande, trabajamos con entregas semanales según lo que necesites.",
    details:
      "Publicamos tu página con enlace listo para compartir en Instagram, WhatsApp o tarjetas. Si elegiste dominio .cl, queda configurado y registrado a tu nombre.",
    points: [
      "Publicación lista y funcionando con certificado HTTPS",
      "Configuración de dominio .cl si tu plan lo incluye",
      "Soporte inicial post-entrega y opción de mejoras futuras",
    ],
  },
];
