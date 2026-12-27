import { useState } from "react";
import type { PromoSeason } from "../config/temporadas";

interface PromoMascotProps {
  season: PromoSeason | null;
}

export function PromoMascot({ season }: PromoMascotProps) {
  const [hasError, setHasError] = useState(false);

  if (!season || !season.mascotImage || season.mascotImage.trim() === "" || hasError) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute -top-10 right-1 z-10 select-none sm:-top-14 sm:right-4 md:-top-20 md:right-6">
      <img
        src={season.mascotImage}
        alt={`Promoción ${season.nombre}`}
        onError={() => setHasError(true)}
        className="animate-mascot-wave h-auto w-20 object-contain sm:w-28 md:w-40 lg:w-48"
        style={{
          filter: `drop-shadow(0 10px 18px ${season.glowColor})`,
        }}
      />
    </div>
  );
}
