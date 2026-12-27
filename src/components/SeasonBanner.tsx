import { ArrowDown, Sparkles } from "lucide-react";
import type { PromoSeason } from "../config/temporadas";

interface SeasonBannerProps {
  season: PromoSeason | null;
}

export function SeasonBanner({ season }: SeasonBannerProps) {
  if (!season) return null;

  return (
    <div className="border-b border-[#c5d4e6] bg-[#f4f7fb] px-4 py-2 dark:border-[#2a4361] dark:bg-[#17283d]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs sm:text-sm">
        <span
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
          style={{ backgroundColor: season.accentLightHex }}
        >
          <Sparkles className="h-3 w-3" />
          -{season.descuento}% OFF · {season.nombre}
        </span>
        <span className="text-[#3b5573] dark:text-[#b8cbe0]">
          Descuento automático en todos los planes por temporada.
        </span>
        <a
          href="#planes"
          className="inline-flex items-center gap-1 font-semibold underline-offset-2 hover:underline"
          style={{ color: season.accentLightHex }}
        >
          <span>Ver promociones</span>
          <ArrowDown className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
