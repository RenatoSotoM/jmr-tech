import { useEffect, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  MessageCircle,
  Minus,
  Plus,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Wifi,
  X,
} from "lucide-react";
import { getActiveSeason, getDiscountedPrice } from "../config/temporadas";
import {
  buildWhatsappLink,
  formatCLP,
  LLAVERO_PRODUCTS,
} from "../data/catalog";
import { ScrollReveal } from "./ScrollReveal";

interface LlaverosAreaViewProps {
  onAddToCart: (id: string, qty: number) => void;
}

const LLAVERO_INCLUDES = [
  "Llavero con chip NFC programado a pedido (compatible con Android y iPhone, sin instalar apps).",
  "Diseño y contenido digital 100% a elección del cliente.",
  "Enlace único y privado (sin anuncios ni precios visibles al abrir).",
] as const;

const CONTENT_IDEAS = [
  "Carta digital o dedicatoria",
  "Fotos y recuerdos",
  "Enlaces a redes o catálogo",
  "Canción o mensaje de audio",
] as const;

const LLAVERO_EXAMPLES = [
  {
    id: "cancion",
    title: "Nuestra Canción",
    subtitle: "Música o dedicatoria",
    image: "/llaveros/llavero-cancion.jpg",
  },
  {
    id: "mascota",
    title: "Mascota",
    subtitle: "Fotos y video de recuerdo",
    image: "/llaveros/llavero-mascota.jpg",
  },
  {
    id: "negocio",
    title: "Tu Negocio",
    subtitle: "Acceso directo a web o catálogo",
    image: "/llaveros/llavero-negocio.jpg",
  },
  {
    id: "emergencia-adulto",
    title: "Ficha de Emergencia",
    subtitle: "Adulto mayor · Datos y contacto",
    image: "/llaveros/llavero-emergencia-adulto.jpg",
  },
  {
    id: "emergencia-nino",
    title: "Ficha de Emergencia",
    subtitle: "Niños · Contactos familiares",
    image: "/llaveros/llavero-emergencia-nino.jpg",
  },
  {
    id: "recuerdo-familiar",
    title: "Familiar o Persona Especial",
    subtitle: "Álbum de recuerdos y dedicatoria",
    image: "/llaveros/llavero-recuerdo-familiar.jpg",
  },
] as const;

export function LlaverosAreaView({ onAddToCart }: LlaverosAreaViewProps) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const [isLoopingSteps, setIsLoopingSteps] = useState(false);
  const [stepFrame, setStepFrame] = useState<0 | 1>(0);

  useEffect(() => {
    if (!isLoopingSteps) return;
    const timer = window.setInterval(() => {
      setStepFrame((prev) => (prev === 0 ? 1 : 0));
    }, 2600);
    return () => window.clearInterval(timer);
  }, [isLoopingSteps]);

  const product = LLAVERO_PRODUCTS[0];
  if (!product) return null;

  const activeSeason = getActiveSeason();
  const discountPercent = activeSeason ? activeSeason.descuento : 0;
  const seasonUnitPrice = getDiscountedPrice(product.unitPrice, discountPercent);

  const regularTotal = product.unitPrice * qty;
  const seasonTotal = seasonUnitPrice * qty;
  const hasBulkRule =
    typeof product.bulkMinQty === "number" &&
    typeof product.bulkTotalForMinQty === "number" &&
    qty >= product.bulkMinQty;
  const bulkTotal = hasBulkRule
    ? Math.round((product.bulkTotalForMinQty! / product.bulkMinQty!) * qty)
    : regularTotal;

  // Se aplica el mejor descuento vigente (sin doble descuento)
  const useSeason = discountPercent > 0 && seasonTotal <= bulkTotal;
  const useBulk = !useSeason && hasBulkRule && bulkTotal < regularTotal;
  const finalTotal = useSeason ? seasonTotal : useBulk ? bulkTotal : regularTotal;
  const savings = Math.max(regularTotal - finalTotal, 0);

  const handleAdd = () => {
    onAddToCart(product.id, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  const activeExample =
    previewIndex !== null ? LLAVERO_EXAMPLES[previewIndex] : null;

  const showPrev = () => {
    setPreviewIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + LLAVERO_EXAMPLES.length) % LLAVERO_EXAMPLES.length
    );
  };

  const showNext = () => {
    setPreviewIndex((prev) =>
      prev === null ? 0 : (prev + 1) % LLAVERO_EXAMPLES.length
    );
  };

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {/* Encabezado */}
      <ScrollReveal>
        <div className="max-w-3xl space-y-3">
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--accent)" }}
          >
            Llaveros NFC · Hecho a pedido
          </p>
          <h1
            className="text-3xl font-extrabold tracking-tight sm:text-4xl"
            style={{ color: "var(--text-primary)" }}
          >
            Llaveros NFC Personalizados
          </h1>
          <p
            className="text-sm leading-relaxed sm:text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            Un llavero físico con chip NFC programado a pedido.{" "}
            <strong style={{ color: "var(--text-primary)" }}>
              El NFC funciona con lo que tú quieras
            </strong>
            : al acercarlo al celular abre tu carta, álbum, música, ficha de
            emergencia o web, sin instalar apps ni mensualidades.
          </p>
        </div>
      </ScrollReveal>

      {/* Tarjeta destacada horizontal en escritorio / bloque completo en móvil */}
      <ScrollReveal delayMs={80}>
        <section
          className="rounded-2xl border p-6 sm:p-8"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--accent)",
          }}
        >
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            {/* Columna izquierda: información y alcance */}
            <div className="space-y-4 md:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    color: "var(--accent)",
                  }}
                >
                  <Wifi className="h-3.5 w-3.5 rotate-90" />
                  A pedido
                </span>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium"
                  style={{
                    backgroundColor: "var(--bg-base)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  Android y iPhone
                </span>
              </div>

              <h2
                className="text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ color: "var(--text-primary)" }}
              >
                {product.name}
              </h2>

              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {product.description}
              </p>

              <ul className="space-y-2.5 pt-1">
                {LLAVERO_INCLUDES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm"
                    style={{ color: "var(--text-primary)" }}
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: "var(--accent)" }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <p
                  className="mb-2 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--text-secondary)" }}
                >
                  ¿Qué puede abrir al acercar el celular?
                </p>
                <div className="flex flex-wrap gap-2">
                  {CONTENT_IDEAS.map((idea) => (
                    <span
                      key={idea}
                      className="rounded-full border px-3 py-1 text-xs font-medium"
                      style={{
                        backgroundColor: "var(--bg-base)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      {idea}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Columna derecha: precio, cantidad y acciones */}
            <div
              className="flex flex-col justify-between gap-5 rounded-xl border p-5 sm:p-6 md:col-span-5"
              style={{
                backgroundColor: "var(--bg-base)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div>
                <p
                  className="text-xs font-medium uppercase tracking-wider"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Valor · A pedido
                </p>
                <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
                  {discountPercent > 0 && (
                    <span
                      className="text-lg line-through opacity-60"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {formatCLP(product.unitPrice)}
                    </span>
                  )}
                  <p
                    className="text-3xl font-extrabold tracking-tight sm:text-4xl"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {formatCLP(seasonUnitPrice)}
                  </p>
                  {activeSeason ? (
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        color: "var(--accent)",
                      }}
                    >
                      <Sparkles className="h-3 w-3" />-{discountPercent}%{" "}
                      {activeSeason.nombre}
                    </span>
                  ) : (
                    <span
                      className="rounded-full px-2.5 py-0.5 text-xs font-bold"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        color: "var(--accent)",
                      }}
                    >
                      3 o más por $6.990
                    </span>
                  )}
                </div>
                <p
                  className="mt-1 text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Pago único, sin mensualidades · Entrega solo del llavero NFC
                  físico programado.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-semibold"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Cantidad
                  </span>
                  <div
                    className="inline-flex items-center gap-2 rounded-xl border px-2 py-1"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Disminuir cantidad"
                      className="cursor-pointer rounded-lg p-1.5 transition hover:opacity-75"
                      style={{ color: "var(--text-primary)" }}
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span
                      className="min-w-[2ch] text-center text-sm font-bold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Aumentar cantidad"
                      className="cursor-pointer rounded-lg p-1.5 transition hover:opacity-75"
                      style={{ color: "var(--text-primary)" }}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span style={{ color: "var(--text-secondary)" }}>
                      Total ({qty} {qty === 1 ? "unidad" : "unidades"})
                    </span>
                    <div className="flex items-center gap-2">
                      {savings > 0 && (
                        <span
                          className="line-through opacity-60"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {formatCLP(regularTotal)}
                        </span>
                      )}
                      <span
                        className="text-sm font-extrabold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {formatCLP(finalTotal)}
                      </span>
                    </div>
                  </div>

                  {savings > 0 ? (
                    <div
                      className="rounded-xl border px-3 py-2 text-center text-xs font-bold transition-all duration-300"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        borderColor: "var(--accent)",
                        color: "var(--accent)",
                      }}
                    >
                      ¡Ahorraste {formatCLP(savings)}{" "}
                      {useSeason && activeSeason
                        ? `(${activeSeason.nombre} -${discountPercent}%)`
                        : `llevando ${qty}`}
                      !
                    </div>
                  ) : (
                    <p
                      className="text-center text-[11px]"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Lleva 3 por {formatCLP(product.bulkTotalForMinQty ?? 6990)}{" "}
                      y ahorra{" "}
                      {formatCLP(
                        product.unitPrice * (product.bulkMinQty ?? 3) -
                          (product.bulkTotalForMinQty ?? 6990)
                      )}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-contrast)",
                  }}
                >
                  <ShoppingCart className="h-4 w-4" />
                  {added
                    ? savings > 0
                      ? `¡Agregado · Ahorraste ${formatCLP(savings)}!`
                      : "¡Agregado!"
                    : "Agregar al carrito"}
                </button>

                <a
                  href={buildWhatsappLink(
                    `Hola JMR Tech, quiero encargar a pedido ${qty} ${
                      qty === 1
                        ? "Llavero NFC Personalizado"
                        : "Llaveros NFC Personalizados"
                    } (${formatCLP(finalTotal)}${
                      useSeason && activeSeason
                        ? ` · ${activeSeason.nombre} -${discountPercent}%`
                        : ""
                    }).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition hover:opacity-85 sm:text-sm"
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
                  Coordinar diseño por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Conoce los pasos: Texto llamativo a la izquierda + foto en bucle a la derecha */}
      <ScrollReveal delayMs={90}>
        <section
          className="rounded-2xl border p-6 sm:p-8"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Texto llamativo al lado izquierdo */}
            <div className="space-y-4 text-left lg:col-span-5">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  color: "var(--accent)",
                }}
              >
                <Wifi className="h-3.5 w-3.5 rotate-90" />
                Conoce los pasos
              </span>

              <h2
                className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl"
                style={{ color: "var(--text-primary)" }}
              >
                Acerca tu teléfono al llavero{" "}
                <span className="italic" style={{ color: "var(--accent)" }}>
                  y ábrelo al instante
                </span>
              </h2>

              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                Sin descargar aplicaciones ni escanear códigos difíciles. Pasa el
                cursor por la imagen (o tócala en celular) para ver el paso a
                paso con calma.
              </p>

              <div className="space-y-2.5 pt-1">
                <div
                  className={`rounded-xl border px-3.5 py-2.5 text-xs transition-colors duration-300 sm:text-sm ${
                    stepFrame === 0 ? "font-semibold" : "opacity-75"
                  }`}
                  style={{
                    backgroundColor: "var(--bg-base)",
                    borderColor:
                      stepFrame === 0 ? "var(--accent)" : "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                >
                  <span style={{ color: "var(--accent)" }}>Paso 1 · </span>
                  Acerca la parte trasera del celular al llavero NFC.
                </div>
                <div
                  className={`rounded-xl border px-3.5 py-2.5 text-xs transition-colors duration-300 sm:text-sm ${
                    stepFrame === 1 ? "font-semibold" : "opacity-75"
                  }`}
                  style={{
                    backgroundColor: "var(--bg-base)",
                    borderColor:
                      stepFrame === 1 ? "var(--accent)" : "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                >
                  <span style={{ color: "var(--accent)" }}>Paso 2 · </span>
                  Se abre automáticamente tu carta, álbum, canción o enlace.
                </div>
              </div>
            </div>

            {/* Imagen interactiva en bucle a la derecha */}
            <div className="lg:col-span-7">
              <div
                onMouseEnter={() => {
                  setStepFrame(1);
                  setIsLoopingSteps(true);
                }}
                onMouseLeave={() => {
                  setIsLoopingSteps(false);
                  setStepFrame(0);
                }}
                onClick={() => setIsLoopingSteps((prev) => !prev)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setIsLoopingSteps((prev) => !prev);
                  }
                }}
                aria-label="Ver secuencia de uso del llavero NFC"
                className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border shadow-sm transition-shadow duration-300 hover:shadow-md"
                style={{
                  backgroundColor: "var(--bg-base)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <img
                  src="/llaveros/paso-1-acercar.jpg"
                  alt="Paso 1: Acerca tu teléfono al llavero NFC"
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                    stepFrame === 0 ? "opacity-100" : "opacity-0"
                  }`}
                />
                <img
                  src="/llaveros/paso-2-abierto.jpg"
                  alt="Paso 2: El contenido digital se abre en el navegador al instante"
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                    stepFrame === 1 ? "opacity-100" : "opacity-0"
                  }`}
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center px-3">
                  <span className="rounded-full border border-white/15 bg-black/65 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {stepFrame === 0
                      ? "1. Acerca tu teléfono al llavero"
                      : "2. Se abre tu contenido al instante"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Galería de ejemplos con botón para revisión */}
      <ScrollReveal delayMs={100}>
        <section className="space-y-5">
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: "var(--accent)" }}
            >
              Ejemplos referenciales
            </p>
            <h2
              className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ color: "var(--text-primary)" }}
            >
              Revisa ideas de cómo puede quedar el tuyo
            </h2>
            <p
              className="mt-1 text-sm"
              style={{ color: "var(--text-secondary)" }}
            >
              Presiona el botón <strong>Revisar</strong> en cualquier ejemplo
              para verlo en detalle.
            </p>
          </div>

          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4">
            {LLAVERO_EXAMPLES.map((item, idx) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-stone-100">
                  <img
                    src={item.image}
                    alt={`${item.title} - ${item.subtitle}`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-2.5 p-3">
                  <div>
                    <h3
                      className="text-sm font-bold leading-snug"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="mt-0.5 text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {item.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPreviewIndex(idx)}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition hover:opacity-90"
                    style={{
                      backgroundColor: "var(--accent)",
                      color: "var(--accent-contrast)",
                    }}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Revisar
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Modal visor de revisión */}
      {activeExample && previewIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`Revisión de ejemplo: ${activeExample.title}`}
          onClick={() => setPreviewIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border shadow-2xl"
            style={{
              backgroundColor: "var(--bg-base)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between border-b px-4 py-3"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <div>
                <p className="text-sm font-bold">{activeExample.title}</p>
                <p
                  className="text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {activeExample.subtitle} · {previewIndex + 1} /{" "}
                  {LLAVERO_EXAMPLES.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewIndex(null)}
                aria-label="Cerrar revisión"
                className="cursor-pointer rounded-lg p-1.5 transition hover:opacity-75"
                style={{ color: "var(--text-secondary)" }}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center justify-center overflow-auto bg-black/5 p-3">
              <img
                src={activeExample.image}
                alt={`${activeExample.title} - ${activeExample.subtitle}`}
                className="max-h-[70vh] w-auto rounded-xl object-contain"
              />
            </div>

            <div
              className="flex items-center justify-between border-t px-4 py-3"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <button
                type="button"
                onClick={showPrev}
                className="inline-flex cursor-pointer items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold transition hover:opacity-80"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              >
                <ChevronLeft className="h-4 w-4" />
                Anterior
              </button>

              <button
                type="button"
                onClick={showNext}
                className="inline-flex cursor-pointer items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold transition hover:opacity-80"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              >
                Siguiente
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
