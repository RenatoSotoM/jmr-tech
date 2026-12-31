import { FileText, Wifi } from "lucide-react";
import { getActiveSeason, getDiscountedPrice } from "../config/temporadas";
import { formatCLP, type AreaId } from "../data/catalog";

interface HeroCompositionProps {
  onSelectArea: (area: Exclude<AreaId, "inicio">) => void;
}

export function HeroComposition({ onSelectArea }: HeroCompositionProps) {
  const activeSeason = getActiveSeason();
  const discountPercent = activeSeason ? activeSeason.descuento : 0;
  const quotePrice = getDiscountedPrice(29990, discountPercent);
  const llaveroPrice = getDiscountedPrice(2490, discountPercent);
  return (
    <div
      className="relative mx-auto flex min-h-[300px] w-full max-w-xl items-center justify-center py-4 sm:min-h-[350px]"
      style={{ perspective: "1200px" }}
    >
      {/* 1. PC / Laptop -> Sitios Web */}
      <button
        type="button"
        onClick={() => onSelectArea("web")}
        aria-label="Explorar Sitios Web"
        className="group relative z-10 -translate-x-3 -translate-y-3 cursor-pointer text-left transition-transform duration-500 [transform:rotateY(5deg)_rotateX(2deg)] hover:[transform:rotateY(0deg)_rotateX(0deg)_scale(1.02)] active:scale-95 sm:-translate-x-6"
      >
        <div
          className="w-64 overflow-hidden rounded-2xl border shadow-sm sm:w-80 lg:w-[350px]"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div
            className="flex items-center justify-between border-b px-3.5 py-2"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <div className="flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full opacity-40"
                style={{ backgroundColor: "var(--text-secondary)" }}
              />
              <span
                className="h-2 w-2 rounded-full opacity-40"
                style={{ backgroundColor: "var(--text-secondary)" }}
              />
              <span
                className="h-2 w-2 rounded-full opacity-40"
                style={{ backgroundColor: "var(--text-secondary)" }}
              />
            </div>
            <span
              className="text-[10px] font-medium"
              style={{ color: "var(--text-secondary)" }}
            >
              tunegocio.cl
            </span>
          </div>

          <div className="space-y-3 p-4">
            <div className="flex items-center justify-between">
              <span
                className="text-sm font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                Tu Negocio
              </span>
              <span
                className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  color: "var(--text-secondary)",
                }}
              >
                Catálogo
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {[1, 2].map((card) => (
                <div
                  key={card}
                  className="rounded-lg border p-2.5"
                  style={{
                    backgroundColor: "var(--bg-base)",
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  <div
                    className="mb-2 h-7 w-full rounded"
                    style={{ backgroundColor: "var(--bg-elevated)" }}
                  />
                  <div
                    className="h-2 w-3/4 rounded"
                    style={{ backgroundColor: "var(--border-subtle)" }}
                  />
                </div>
              ))}
            </div>

            <div
              className="rounded-lg py-2 text-center text-[11px] font-semibold"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
            >
              Pedir por WhatsApp
            </div>
          </div>
        </div>

        <div
          className="mx-auto h-2.5 w-72 rounded-b-xl border-x border-b sm:w-[356px] lg:w-[386px]"
          style={{
            backgroundColor: "var(--bg-elevated)",
            borderColor: "var(--border-subtle)",
          }}
        />
      </button>

      {/* 2. Tarjeta flotante -> Generador de Cotizaciones */}
      <button
        type="button"
        onClick={() => onSelectArea("herramientas")}
        aria-label="Explorar Generador de Cotizaciones"
        className="absolute right-1 bottom-3 z-20 flex w-48 cursor-pointer flex-col gap-2 rounded-2xl border p-3.5 text-left shadow-md transition-transform duration-500 [transform:rotateY(-6deg)_rotateX(3deg)] hover:[transform:rotateY(0deg)_rotateX(0deg)_scale(1.03)] active:scale-95 sm:right-2 sm:bottom-5 sm:w-52 sm:p-4"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--accent)",
          color: "var(--text-primary)",
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold"
            style={{
              backgroundColor: "var(--bg-elevated)",
              color: "var(--accent)",
            }}
          >
            <FileText className="h-3 w-3" />
            Cotización A4
          </span>
          <span
            className="text-[10px] font-semibold"
            style={{ color: "var(--text-secondary)" }}
          >
            N° 0042
          </span>
        </div>

        <div
          className="space-y-1.5 rounded-xl border p-2.5"
          style={{
            backgroundColor: "var(--bg-base)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="flex items-center justify-between text-[10px]">
            <span style={{ color: "var(--text-secondary)" }}>
              App PWA · PDF A4
            </span>
            <span className="font-bold" style={{ color: "var(--text-primary)" }}>
              {formatCLP(quotePrice).replace(" CLP", "")}
            </span>
          </div>
          <div
            className="h-1.5 w-full rounded-full"
            style={{ backgroundColor: "var(--bg-elevated)" }}
          />
          <p
            className="pt-0.5 text-[10px] font-medium"
            style={{ color: "var(--text-secondary)" }}
          >
            5 plantillas por rubro
          </p>
        </div>
      </button>

      {/* 3. Llavero NFC circular -> Llaveros NFC */}
      <button
        type="button"
        onClick={() => onSelectArea("llaveros")}
        aria-label="Explorar Llaveros NFC Personalizados"
        className="absolute top-3 right-2 z-30 flex h-24 w-24 cursor-pointer flex-col items-center justify-center rounded-full border-2 p-2 text-center shadow-md transition-transform duration-500 [transform:rotateY(-8deg)_rotateX(5deg)] hover:[transform:rotateY(0deg)_rotateX(0deg)_scale(1.05)] active:scale-95 sm:top-5 sm:right-4 sm:h-28 sm:w-28"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--accent)",
          color: "var(--text-primary)",
        }}
      >
        <Wifi
          className="mb-1 h-3.5 w-3.5 rotate-90"
          style={{ color: "var(--accent)" }}
        />
        <span className="text-[11px] font-bold leading-tight">Llavero NFC</span>
        <span
          className="mt-0.5 text-[9px] font-medium"
          style={{ color: "var(--text-secondary)" }}
        >
          {formatCLP(llaveroPrice).replace(" CLP", "")}{" "}
          {discountPercent > 0 ? `· -${discountPercent}%` : "· 3x $6.990"}
        </span>
      </button>
    </div>
  );
}
