export type SeasonId =
  | "navidad"
  | "anoNuevo"
  | "enamorados"
  | "fiestasPatrias"
  | "halloween";

export interface PromoSeason {
  id: SeasonId;
  nombre: string;
  inicio: string; // MM-DD
  fin: string; // MM-DD
  descuento: number; // 20 = 20% OFF
  accentHex: string;
  accentLightHex: string;
  glowColor: string;
  mascotImage?: string;
}

/**
 * Control único de temporada para toda la web y #comprobante:
 * - "auto": detecta automáticamente según la fecha actual.
 * - SeasonId (ej. "navidad", "anoNuevo", "halloween"): fuerza esa temporada.
 * - null: desactiva por completo los descuentos de temporada (precios normales).
 */
export const ACTIVE_SEASON_ID: SeasonId | "auto" | null = "auto";

/**
 * Alias de compatibilidad (si prefieres forzar desde aquí, usa ACTIVE_SEASON_ID).
 */
export const TEMPORADA_MANUAL: SeasonId | null = null;

export const PROMO_SEASONS: PromoSeason[] = [
  {
    id: "navidad",
    nombre: "Navidad",
    inicio: "12-25",
    fin: "12-30",
    descuento: 20,
    accentHex: "#34d399",
    accentLightHex: "#059669",
    glowColor: "rgba(16, 185, 129, 0.35)",
    mascotImage: "/promos/navidad.png",
  },
  {
    id: "anoNuevo",
    nombre: "Año Nuevo",
    inicio: "12-31",
    fin: "01-02",
    descuento: 20,
    accentHex: "#fbbf24",
    accentLightHex: "#b45309",
    glowColor: "rgba(245, 158, 11, 0.35)",
    mascotImage: undefined,
  },
  {
    id: "enamorados",
    nombre: "Día de los Enamorados",
    inicio: "02-10",
    fin: "02-15",
    descuento: 20,
    accentHex: "#f472b6",
    accentLightHex: "#be185d",
    glowColor: "rgba(236, 72, 153, 0.35)",
    mascotImage: undefined,
  },
  {
    id: "fiestasPatrias",
    nombre: "Fiestas Patrias",
    inicio: "09-15",
    fin: "09-20",
    descuento: 20,
    accentHex: "#f87171",
    accentLightHex: "#dc2626",
    glowColor: "rgba(239, 68, 68, 0.35)",
    mascotImage: undefined,
  },
  {
    id: "halloween",
    nombre: "Halloween",
    inicio: "10-28",
    fin: "10-31",
    descuento: 20,
    accentHex: "#fb923c",
    accentLightHex: "#c2410c",
    glowColor: "rgba(249, 115, 22, 0.35)",
    mascotImage: undefined,
  },
];

function isDateInRange(mmdd: string, inicio: string, fin: string): boolean {
  return inicio <= fin
    ? mmdd >= inicio && mmdd <= fin
    : mmdd >= inicio || mmdd <= fin;
}

export function getActiveSeason(date: Date = new Date()): PromoSeason | null {
  if (ACTIVE_SEASON_ID === null) {
    return null;
  }

  const forcedManual =
    TEMPORADA_MANUAL ??
    (ACTIVE_SEASON_ID !== "auto" ? ACTIVE_SEASON_ID : null);

  if (forcedManual) {
    return PROMO_SEASONS.find((s) => s.id === forcedManual) ?? null;
  }

  if (typeof window !== "undefined") {
    const forced = new URLSearchParams(window.location.search).get("tema");
    if (forced === "normal") return null;
    if (forced) {
      const match = PROMO_SEASONS.find((s) => s.id === forced);
      if (match) return match;
    }
  }

  const mmdd = `${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate()
  ).padStart(2, "0")}`;

  return (
    PROMO_SEASONS.find((season) =>
      isDateInRange(mmdd, season.inicio, season.fin)
    ) ?? null
  );
}

export function getDiscountedPrice(
  basePrice: number,
  discountPercent: number = 0
): number {
  return Math.round(basePrice * (1 - discountPercent / 100));
}

export function formatCLP(amount: number): string {
  return `$${amount.toLocaleString("es-CL")}`;
}

export function getSeasonDefaultNote(season: PromoSeason | null): string {
  if (!season || season.descuento <= 0) return "";
  return `Incluye ${season.descuento}% de descuento (${season.nombre}).`;
}

/**
 * Compatibilidad para componentes existentes (ReceiptGenerator / ChatWidget).
 */
export function obtenerTemporadaActiva() {
  const active = getActiveSeason();
  if (!active) {
    return {
      id: "normal" as const,
      nombre: "Normal",
      descuento: 0,
    };
  }
  return {
    id: active.id,
    nombre: active.nombre,
    descuento: active.descuento / 100,
    icono: "",
  };
}

export function calcularPrecio(precioBase: number, descuentoDecimal = 0) {
  const final = Math.round(precioBase * (1 - descuentoDecimal));
  return {
    original: formatCLP(precioBase),
    final: formatCLP(final),
    tieneDescuento: descuentoDecimal > 0,
  };
}
