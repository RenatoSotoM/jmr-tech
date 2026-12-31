import { useState } from "react";
import { ArrowDown, ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import {
  getActiveSeason,
  getDiscountedPrice,
} from "../config/temporadas";
import {
  AREA_CARDS,
  buildWhatsappLink,
  formatCLP,
  type AreaCard,
  type AreaId,
} from "../data/catalog";
import { HeroComposition } from "./HeroComposition";
import { HomeAboutSection } from "./HomeAboutSection";
import { HomeReviewsSection } from "./HomeReviewsSection";
import { ScrollReveal } from "./ScrollReveal";

interface HomeViewProps {
  onSelectArea: (area: Exclude<AreaId, "inicio">) => void;
}

const FALLBACK_GRADIENTS: Record<AreaCard["id"], string> = {
  web: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
  herramientas: "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 100%)",
  llaveros: "linear-gradient(135deg, #312e81 0%, #4338ca 100%)",
};

const AREA_META: Record<
  AreaCard["id"],
  {
    tag: string;
    basePrice: number;
    prefix?: string;
    suffix: string;
    ctaLabel: string;
  }
> = {
  web: {
    tag: "Desarrollo Web",
    basePrice: 39990,
    prefix: "Desde ",
    suffix: " · pago único",
    ctaLabel: "Ver 4 planes web",
  },
  herramientas: {
    tag: "Herramienta Pyme",
    basePrice: 29990,
    suffix: " · pago único",
    ctaLabel: "Ver 5 plantillas A4",
  },
  llaveros: {
    tag: "A pedido",
    basePrice: 2490,
    suffix: " c/u · 3x $6.990",
    ctaLabel: "Ver Llavero NFC",
  },
};

export function HomeView({ onSelectArea }: HomeViewProps) {
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const activeSeason = getActiveSeason();
  const discountPercent = activeSeason ? activeSeason.descuento : 0;

  const scrollToSolutions = () => {
    document
      .getElementById("soluciones")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="inicio">
      {/* 1. Hero editorial limpio y proporcionado */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <section
          aria-labelledby="hero-heading"
          className="grid grid-cols-1 items-center gap-8 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-16"
        >
          <div className="space-y-5 text-center lg:col-span-6 lg:text-left">
            {activeSeason && (
              <div
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--accent)",
                  color: "var(--accent)",
                }}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {activeSeason.nombre} · -{activeSeason.descuento}% OFF en todo
                  el catálogo
                </span>
              </div>
            )}

            <p
              className="text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: "var(--accent)" }}
            >
              JMR TECH · @jmrtech.cl
            </p>

            <h1
              id="hero-heading"
              className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl"
              style={{ color: "var(--text-primary)" }}
            >
              Conecta tu negocio.
              <span
                className="mt-1.5 block font-bold italic"
                style={{ color: "var(--accent)" }}
              >
                Haz que cobre vida.
              </span>
            </h1>

            <p
              className="mx-auto max-w-xl text-sm leading-relaxed sm:text-base lg:mx-0"
              style={{ color: "var(--text-secondary)" }}
            >
              Sitios web rápidos para negocios, generador de cotizaciones PWA en
              PDF y llaveros NFC personalizados a pedido. Sin comisiones
              ocultas.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1 lg:justify-start">
              <button
                type="button"
                onClick={scrollToSolutions}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-contrast)",
                }}
              >
                <span>Ver soluciones</span>
                <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </button>

              <a
                href={buildWhatsappLink(
                  "Hola JMR Tech, me gustaría cotizar una solución para mi negocio."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              >
                <MessageCircle
                  className="h-4 w-4"
                  style={{ color: "var(--accent)" }}
                />
                <span>Cotiza con nosotros</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ScrollReveal delayMs={80}>
              <HeroComposition onSelectArea={onSelectArea} />
            </ScrollReveal>
          </div>
        </section>
      </div>

      {/* 2. Soluciones en 2 tarjetas limpias y estructuradas (imagen arriba, detalle abajo) */}
      <section
        id="soluciones"
        aria-labelledby="soluciones-heading"
        className="mx-auto max-w-6xl scroll-mt-20 border-t px-4 py-12 sm:px-6 lg:py-16"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              Soluciones
            </span>
            <h2
              id="soluciones-heading"
              className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ color: "var(--text-primary)" }}
            >
              Tres áreas claras para tu negocio o regalo
            </h2>
          </div>
          <p
            className="text-xs sm:text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            Pago único · Trato directo por WhatsApp
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {AREA_CARDS.map((area, index) => {
            const isBroken = brokenImages[area.id];
            const meta = AREA_META[area.id];
            return (
              <ScrollReveal key={area.id} delayMs={index * 80}>
                <article
                  role="button"
                  tabIndex={0}
                  aria-label={`${area.title}: ${area.slogan}`}
                  onClick={() => onSelectArea(area.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectArea(area.id);
                    }
                  }}
                  className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  <div className="relative h-48 w-full overflow-hidden sm:h-56">
                    {!isBroken ? (
                      <img
                        src={area.image}
                        alt={area.imageAlt}
                        onError={() =>
                          setBrokenImages((prev) => ({
                            ...prev,
                            [area.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                        style={{ background: FALLBACK_GRADIENTS[area.id] }}
                      />
                    )}
                    <span className="pointer-events-none absolute top-3 left-3 rounded-full border border-white/15 bg-black/50 px-2.5 py-0.5 text-[10px] font-medium text-white/95 backdrop-blur-sm">
                      Imagen referencial
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="text-xs font-semibold uppercase tracking-wider"
                          style={{ color: "var(--accent)" }}
                        >
                          {meta.tag}
                        </span>
                        <span
                          className="text-xs font-medium"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {discountPercent > 0 && (
                            <span className="mr-1.5 line-through opacity-60">
                              {formatCLP(meta.basePrice)}
                            </span>
                          )}
                          <span
                            className={discountPercent > 0 ? "font-bold" : ""}
                            style={
                              discountPercent > 0
                                ? { color: "var(--accent)" }
                                : undefined
                            }
                          >
                            {meta.prefix ?? ""}
                            {formatCLP(
                              getDiscountedPrice(meta.basePrice, discountPercent)
                            )}
                          </span>
                          {meta.suffix}
                        </span>
                      </div>

                      <h3
                        className="mt-2 text-xl font-bold tracking-tight sm:text-2xl"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {area.title}
                      </h3>

                      <p
                        className="mt-2 text-sm leading-relaxed"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {area.slogan}
                      </p>
                    </div>

                    <div
                      className="mt-5 flex items-center justify-between border-t pt-4"
                      style={{ borderColor: "var(--border-subtle)" }}
                    >
                      <span
                        className="inline-flex items-center gap-1.5 text-sm font-semibold"
                        style={{ color: "var(--accent)" }}
                      >
                        {meta.ctaLabel}
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* 3. Nosotros + Cómo trabajamos y 4. Reseñas + Clientes */}
      <div className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:pb-16">
        <ScrollReveal>
          <HomeAboutSection />
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <HomeReviewsSection />
        </ScrollReveal>
      </div>
    </div>
  );
}
