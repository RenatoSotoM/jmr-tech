export interface TemaTemporada {
  fondoBase: string;
  fondoGradiente: string;
  tarjeta: string;
  borde: string;
  acento: string;
  acentoHover: string;
  glow: string;
  textoBoton: string;
}

export interface Temporada {
  id: "navidad" | "anoNuevo" | "halloween" | "fiestasPatrias" | "normal";
  nombre: string;
  inicio?: string;
  fin?: string;
  titulo: string | null;
  mensaje: string | null;
  descuento: number;
  imagen: string | null;
  personajePlanes: string | null;
  textoPoder: string | null;
  icono: string | null;
  tema: TemaTemporada;
}

export interface PrecioCalculado {
  original: string;
  final: string;
  tieneDescuento: boolean;
}

export const TEMPORADAS: Temporada[] = [
  {
    id: "navidad",
    nombre: "Navidad",
    inicio: "12-25",
    fin: "12-30",
    titulo: "¡Especial de Navidad!",
    mensaje: "20% de descuento en todos los planes",
    descuento: 0.2,
    imagen: "/img/promo-navidad-doom.png",
    personajePlanes: "/img/doom-poder.webp",
    textoPoder: "20% OFF aplicado en todos los planes",
    icono: "🎄",
    tema: {
      fondoBase: "#060b08",
      fondoGradiente:
        "radial-gradient(circle at top, rgba(34, 197, 94, 0.22), transparent 55%), linear-gradient(180deg, #060b08 0%, #0b1610 100%)",
      tarjeta: "rgba(10, 22, 16, 0.86)",
      borde: "rgba(34, 197, 94, 0.45)",
      acento: "#22c55e",
      acentoHover: "#4ade80",
      glow: "0 0 24px rgba(34, 197, 94, 0.25)",
      textoBoton: "#050d08",
    },
  },
  {
    id: "anoNuevo",
    nombre: "Año Nuevo",
    inicio: "12-31",
    fin: "01-05",
    titulo: "¡Especial de Año Nuevo!",
    mensaje: "25% de descuento en todos los planes para partir el año con web",
    descuento: 0.25,
    imagen: null,
    personajePlanes: null,
    textoPoder: "25% OFF de Año Nuevo",
    icono: "🎆",
    tema: {
      fondoBase: "#09080f",
      fondoGradiente:
        "radial-gradient(circle at top, rgba(250, 204, 21, 0.20), transparent 55%), linear-gradient(180deg, #09080f 0%, #14111d 100%)",
      tarjeta: "rgba(24, 20, 34, 0.85)",
      borde: "rgba(250, 204, 21, 0.45)",
      acento: "#facc15",
      acentoHover: "#fde047",
      glow: "0 0 24px rgba(250, 204, 21, 0.25)",
      textoBoton: "#09080f",
    },
  },
  {
    id: "halloween",
    nombre: "Halloween",
    inicio: "10-25",
    fin: "11-02",
    titulo: "¡Especial Halloween!",
    mensaje: "20% de descuento en todos los planes",
    descuento: 0.2,
    imagen: null,
    personajePlanes: null,
    textoPoder: "20% OFF de Halloween",
    icono: "🎃",
    tema: {
      fondoBase: "#0b0706",
      fondoGradiente:
        "radial-gradient(circle at top, rgba(249, 115, 22, 0.22), transparent 55%), linear-gradient(180deg, #0b0706 0%, #190e0a 100%)",
      tarjeta: "rgba(26, 15, 11, 0.86)",
      borde: "rgba(249, 115, 22, 0.45)",
      acento: "#f97316",
      acentoHover: "#fb923c",
      glow: "0 0 24px rgba(249, 115, 22, 0.25)",
      textoBoton: "#0b0706",
    },
  },
  {
    id: "fiestasPatrias",
    nombre: "Fiestas Patrias",
    inicio: "09-12",
    fin: "09-20",
    titulo: "¡Especial Fiestas Patrias!",
    mensaje: "20% de descuento dieciochero en todos los planes",
    descuento: 0.2,
    imagen: null,
    personajePlanes: null,
    textoPoder: "20% OFF dieciochero",
    icono: "🇨🇱",
    tema: {
      fondoBase: "#070b14",
      fondoGradiente:
        "radial-gradient(circle at top left, rgba(239, 68, 68, 0.22), transparent 50%), radial-gradient(circle at bottom right, rgba(37, 99, 235, 0.22), transparent 50%), #070b14",
      tarjeta: "rgba(15, 23, 42, 0.86)",
      borde: "rgba(239, 68, 68, 0.45)",
      acento: "#ef4444",
      acentoHover: "#f87171",
      glow: "0 0 24px rgba(239, 68, 68, 0.25)",
      textoBoton: "#ffffff",
    },
  },
];

export const TEMPORADA_NORMAL: Temporada = {
  id: "normal",
  nombre: "Normal",
  titulo: null,
  mensaje: null,
  descuento: 0,
  imagen: null,
  personajePlanes: null,
  textoPoder: null,
  icono: null,
  tema: {
    fondoBase: "#0b132b",
    fondoGradiente:
      "radial-gradient(circle at top, rgba(0, 229, 255, 0.14), transparent 55%), #0b132b",
    tarjeta: "rgba(15, 23, 42, 0.85)",
    borde: "rgba(0, 229, 255, 0.35)",
    acento: "#00e5ff",
    acentoHover: "#67e8f9",
    glow: "0 0 22px rgba(0, 229, 255, 0.20)",
    textoBoton: "#0b132b",
  },
};

function estaEnRango(hoyMMDD: string, inicio?: string, fin?: string): boolean {
  if (!inicio || !fin) return false;
  return inicio <= fin
    ? hoyMMDD >= inicio && hoyMMDD <= fin
    : hoyMMDD >= inicio || hoyMMDD <= fin;
}

export function obtenerTemporadaActiva(): Temporada {
  if (typeof window !== "undefined") {
    const temaForzado = new URLSearchParams(window.location.search).get("tema");
    if (temaForzado === "normal") return TEMPORADA_NORMAL;
    if (temaForzado) {
      return TEMPORADAS.find((t) => t.id === temaForzado) || TEMPORADA_NORMAL;
    }
  }

  const ahora = new Date();
  const hoyMMDD = `${String(ahora.getMonth() + 1).padStart(2, "0")}-${String(
    ahora.getDate()
  ).padStart(2, "0")}`;

  return (
    TEMPORADAS.find((t) => estaEnRango(hoyMMDD, t.inicio, t.fin)) ||
    TEMPORADA_NORMAL
  );
}

export function aplicarTemaGlobal(temporada: Temporada): void {
  const root = document.documentElement;
  const { tema } = temporada;

  root.style.setProperty("--bg-base", tema.fondoBase);
  root.style.setProperty("--bg-gradient", tema.fondoGradiente);
  root.style.setProperty("--card-bg", tema.tarjeta);
  root.style.setProperty("--accent", tema.acento);
  root.style.setProperty("--accent-hover", tema.acentoHover);
  root.style.setProperty("--border-accent", tema.borde);
  root.style.setProperty("--glow", tema.glow);
  root.style.setProperty("--btn-text", tema.textoBoton);
}

export function calcularPrecio(
  precioBase: number,
  descuento = 0
): PrecioCalculado {
  const final = Math.round(precioBase * (1 - descuento));
  const formatear = (n: number) => `$${n.toLocaleString("es-CL")}`;
  return {
    original: formatear(precioBase),
    final: formatear(final),
    tieneDescuento: descuento > 0,
  };
}
