import type { Temporada } from "../config/temporadas";

interface SeasonBannerProps {
  temporada: Temporada;
}

export function SeasonBanner({ temporada }: SeasonBannerProps) {
  if (temporada.descuento <= 0) return null;

  return (
    <section className="px-5 pt-6">
      <div
        className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 rounded-2xl border p-5 sm:flex-row sm:px-7"
        style={{
          backgroundColor: "var(--card-bg)",
          borderColor: "var(--border-accent)",
          boxShadow: "var(--glow)",
        }}
      >
        <div className="text-center sm:text-left">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--btn-text)",
            }}
          >
            {temporada.icono} {temporada.nombre} ·{" "}
            {Math.round(temporada.descuento * 100)}% OFF
          </span>
          {temporada.titulo && (
            <h2 className="mt-2.5 text-xl font-extrabold text-white sm:text-2xl">
              {temporada.titulo}
            </h2>
          )}
          {temporada.mensaje && (
            <p className="mt-1 text-sm text-slate-300">{temporada.mensaje}</p>
          )}
        </div>

        {temporada.imagen && (
          <img
            src={temporada.imagen}
            alt={temporada.nombre}
            className="max-h-40 w-auto shrink-0 rounded-xl object-contain"
          />
        )}
      </div>
    </section>
  );
}
