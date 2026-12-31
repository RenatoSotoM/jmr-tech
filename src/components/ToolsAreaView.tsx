import { useState } from "react";
import {
  Check,
  Download,
  FileText,
  ShoppingCart,
  Sparkles,
  WifiOff,
} from "lucide-react";
import { getActiveSeason, getDiscountedPrice } from "../config/temporadas";
import { formatCLP, TOOL_PRODUCTS } from "../data/catalog";
import {
  QuoteTemplatePreview,
  type QuoteTemplateId,
} from "./QuoteTemplatePreview";
import { ScrollReveal } from "./ScrollReveal";

interface ToolsAreaViewProps {
  onAddToCart: (id: string) => void;
}

interface QuoteTemplate {
  id: QuoteTemplateId;
  name: string;
  rubro: string;
  description: string;
}

const QUOTE_TEMPLATES: QuoteTemplate[] = [
  {
    id: "clasica",
    name: "Clásica Corporativa",
    rubro: "Consultoras, oficinas y servicios B2B",
    description:
      "Cabecera azul marino formal, folio, datos tributarios y transferencia bancaria.",
  },
  {
    id: "minimalista",
    name: "Minimalista Emprendedor",
    rubro: "Tiendas, diseño, estética y pymes",
    description:
      "Fondo limpio con mucho aire, tipografía moderna y lectura rápida en celular.",
  },
  {
    id: "tecnicos",
    name: "Servicios Técnicos / Mantención",
    rubro: "Climatización, electricidad, computación",
    description:
      "Separa mano de obra, repuestos, diagnóstico técnico y garantía de 90 días.",
  },
  {
    id: "industrial",
    name: "Industrial / Obra / Maestranza",
    rubro: "Estructuras, ferretería, obras y talleres",
    description:
      "Planilla técnica con N° de orden, plazo de ejecución, peso/medidas y vigencia.",
  },
  {
    id: "eventos",
    name: "Eventos / Packs",
    rubro: "Banquetería, cumpleaños, arriendo y regalos",
    description:
      "Diseño cálido con fecha del evento, detalle del pack, abono 50% y saldo.",
  },
];

const QUOTE_FEATURES = [
  "App PWA instalable (funciona sin internet)",
  "5 plantillas A4 distintas según tu rubro",
  "Exporta en PDF (.pdf) de alta nitidez",
  "Subtotal, IVA 19% opcional, folio único y tu logo",
] as const;

const QUOTE_COUNTER_KEY = "jmr-quote-counter";

function getInitialQuoteNumber(): number {
  if (typeof window === "undefined") return 42;
  const saved = Number(window.localStorage.getItem(QUOTE_COUNTER_KEY));
  return Number.isFinite(saved) && saved >= 1 ? saved : 42;
}

export function ToolsAreaView({ onAddToCart }: ToolsAreaViewProps) {
  const [selectedTemplateId, setSelectedTemplateId] =
    useState<QuoteTemplateId>("clasica");
  const [includeIva, setIncludeIva] = useState(true);
  const [quoteNumber, setQuoteNumber] = useState<number>(getInitialQuoteNumber);
  const [generatedNotice, setGeneratedNotice] = useState(false);
  const [addedId, setAddedId] = useState<string | null>(null);

  const product = TOOL_PRODUCTS[0];
  const activeSeason = getActiveSeason();
  const discountPercent = activeSeason ? activeSeason.descuento : 0;

  const selectedTemplate =
    QUOTE_TEMPLATES.find((item) => item.id === selectedTemplateId) ??
    QUOTE_TEMPLATES[0];

  const handleGenerateQuote = () => {
    setQuoteNumber((prev) => {
      const next = prev + 1;
      if (typeof window !== "undefined") {
        window.localStorage.setItem(QUOTE_COUNTER_KEY, String(next));
      }
      return next;
    });
    setGeneratedNotice(true);
    window.setTimeout(() => setGeneratedNotice(false), 1400);
  };

  const handleAdd = (id: string) => {
    onAddToCart(id);
    setAddedId(id);
    window.setTimeout(() => {
      setAddedId((prev) => (prev === id ? null : prev));
    }, 1200);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {/* Encabezado de área */}
      <ScrollReveal>
        <div className="max-w-3xl space-y-3">
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--accent)" }}
          >
            Herramientas Pyme · Pago único
          </p>
          <h1
            className="text-3xl font-extrabold tracking-tight sm:text-4xl"
            style={{ color: "var(--text-primary)" }}
          >
            Generador de Cotizaciones (5 Plantillas A4)
          </h1>
          <p
            className="text-sm leading-relaxed sm:text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            App PWA instalable que funciona sin internet. Crea y descarga
            cotizaciones profesionales en PDF de alta nitidez desde tu PC o
            celular, personalizadas con el logo y los datos de tu negocio.
          </p>
        </div>
      </ScrollReveal>

      {/* Selector de 5 plantillas + Vista previa A4 */}
      <section className="space-y-6">
        <ScrollReveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                className="text-xl font-bold tracking-tight sm:text-2xl"
                style={{ color: "var(--text-primary)" }}
              >
                Elige tu plantilla según tu rubro
              </h2>
              <p
                className="mt-1 text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                Todas las plantillas mantienen el mismo formato A4 y folio único
                incremental.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              >
                <FileText
                  className="h-3.5 w-3.5"
                  style={{ color: "var(--accent)" }}
                />
                PDF (.pdf) alta nitidez
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              >
                <WifiOff
                  className="h-3.5 w-3.5"
                  style={{ color: "var(--accent)" }}
                />
                App PWA sin internet
              </span>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Selector de las 5 plantillas */}
          <ScrollReveal className="space-y-3 lg:col-span-5">
            {QUOTE_TEMPLATES.map((tpl) => {
              const active = tpl.id === selectedTemplateId;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setSelectedTemplateId(tpl.id)}
                  className="w-full cursor-pointer rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: active
                      ? "var(--bg-elevated)"
                      : "var(--bg-surface)",
                    borderColor: active
                      ? "var(--accent)"
                      : "var(--border-subtle)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-sm font-bold sm:text-base"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {tpl.name}
                    </span>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                      style={{
                        backgroundColor: active
                          ? "var(--accent)"
                          : "var(--bg-base)",
                        color: active
                          ? "var(--accent-contrast)"
                          : "var(--text-secondary)",
                      }}
                    >
                      {active ? "Vista activa" : "Ver diseño"}
                    </span>
                  </div>
                  <p
                    className="mt-1 text-xs font-medium"
                    style={{ color: "var(--accent)" }}
                  >
                    {tpl.rubro}
                  </p>
                  <p
                    className="mt-1 text-xs leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {tpl.description}
                  </p>
                </button>
              );
            })}
          </ScrollReveal>

          {/* Vista previa A4 */}
          <ScrollReveal delayMs={80} className="space-y-3 lg:col-span-7">
            <div
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--accent)" }}
                >
                  Vista previa A4 · {selectedTemplate.name} · N°{" "}
                  {String(quoteNumber).padStart(4, "0")}
                </p>
                <p
                  className="text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Cada descarga suma +1 al número único para evitar duplicados.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <label
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium"
                  style={{
                    backgroundColor: "var(--bg-base)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={includeIva}
                    onChange={(e) => setIncludeIva(e.target.checked)}
                    className="h-3.5 w-3.5 rounded"
                  />
                  IVA (19%)
                </label>

                <button
                  type="button"
                  onClick={handleGenerateQuote}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-transform hover:-translate-y-0.5"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-contrast)",
                  }}
                >
                  <Download className="h-3.5 w-3.5" />
                  {generatedNotice
                    ? `¡Folio #${String(quoteNumber).padStart(4, "0")} listo!`
                    : "Generar / Descargar (+1)"}
                </button>
              </div>
            </div>

            <QuoteTemplatePreview
              templateId={selectedTemplateId}
              includeIva={includeIva}
              quoteNumber={quoteNumber}
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Tarjeta única de precio y contratación */}
      {product && (
        <ScrollReveal>
          <section
            className="rounded-2xl border p-6 sm:p-8"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--accent)",
            }}
          >
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
              <div className="space-y-3 md:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2
                    className="text-xl font-bold sm:text-2xl"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {product.name}
                  </h2>
                  {product.badge && (
                    <span
                      className="rounded-full px-3 py-0.5 text-xs font-semibold"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        color: "var(--accent)",
                      }}
                    >
                      {product.badge}
                    </span>
                  )}
                </div>

                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {product.description}
                </p>

                <ul className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
                  {QUOTE_FEATURES.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs sm:text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: "var(--accent)" }}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="flex flex-col justify-between gap-4 rounded-xl border p-5 md:col-span-4"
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
                    Valor lanzamiento
                  </p>
                  {discountPercent > 0 && (
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className="line-through opacity-60"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {formatCLP(product.unitPrice)}
                      </span>
                      <span
                        className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold"
                        style={{
                          backgroundColor: "var(--bg-elevated)",
                          color: "var(--accent)",
                        }}
                      >
                        <Sparkles className="h-3 w-3" />-{discountPercent}%{" "}
                        {activeSeason?.nombre}
                      </span>
                    </div>
                  )}
                  <p
                    className="mt-1 text-3xl font-extrabold tracking-tight"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {formatCLP(
                      getDiscountedPrice(product.unitPrice, discountPercent)
                    )}
                  </p>
                  <p
                    className="mt-0.5 text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Pago único · Sin mensualidades
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleAdd(product.id)}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-contrast)",
                  }}
                >
                  <ShoppingCart className="h-4 w-4" />
                  {addedId === product.id
                    ? "¡Agregado!"
                    : "Agregar al carrito"}
                </button>
              </div>
            </div>

            <p
              className="mt-5 border-t pt-4 text-center text-xs"
              style={{
                borderColor: "var(--border-subtle)",
                color: "var(--text-secondary)",
              }}
            >
              Funciona sin nube ni historial guardado en servidor: cada cliente
              descarga y guarda sus archivos donde prefiera.
            </p>
          </section>
        </ScrollReveal>
      )}
    </div>
  );
}
