import { useEffect, useState } from "react";
import {
  ArrowDown,
  Check,
  Database,
  Lock,
  MessageCircle,
  Package,
  ShieldCheck,
  ShoppingBag,
  X,
} from "lucide-react";
import {
  formatCLP,
  getDiscountedPrice,
  type PromoSeason,
} from "../config/temporadas";
import { buildWhatsappUrl } from "../data/contact";
import type { Plan } from "../data/plans";

interface PlanModalProps {
  plan: Plan | null;
  season: PromoSeason | null;
  theme: "dark" | "light";
  onClose: () => void;
  onPreviewFakeWsp: (message: string, replyMessage?: string) => void;
}

type ModalTab = "condiciones" | "ejemplo";

export function PlanModal({
  plan,
  season,
  theme,
  onClose,
  onPreviewFakeWsp,
}: PlanModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>("condiciones");
  const [domainStep, setDomainStep] = useState<0 | 1>(0);

  useEffect(() => {
    if (!plan) return;
    setActiveTab("condiciones");
    setDomainStep(0);
  }, [plan]);

  useEffect(() => {
    if (!plan || plan.id !== "negocio" || activeTab !== "ejemplo") return;
    setDomainStep(0);
    const timer = window.setInterval(() => {
      setDomainStep((prev) => (prev === 0 ? 1 : 0));
    }, 2000);
    return () => window.clearInterval(timer);
  }, [plan, activeTab]);

  if (!plan) return null;

  const finalPrice = season
    ? getDiscountedPrice(plan.basePrice, season.descuento)
    : plan.basePrice;
  const priceLabel = `${plan.desde ? "Desde " : ""}${formatCLP(finalPrice)}`;
  const accentColor = season
    ? theme === "dark"
      ? season.accentHex
      : season.accentLightHex
    : undefined;

  const wspMessage = season
    ? `Hola JMR Tech, me interesa cotizar la promoción ${season.nombre} (-${season.descuento}% OFF) para "${plan.name}" (${priceLabel} CLP).`
    : `Hola JMR Tech, me interesa cotizar el plan "${plan.name}".`;

  const goToSimulator = () => {
    onClose();
    const el = document.getElementById("simulador");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Detalles de ${plan.name}`}
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#c5d4e6] bg-[#f4f7fb] text-[#0f2238] shadow-xl dark:border-[#2a4361] dark:bg-[#17283d] dark:text-[#e8eef5]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header del modal */}
        <div className="flex items-start justify-between gap-4 border-b border-[#c5d4e6] px-5 py-4 dark:border-[#2a4361]">
          <div>
            <h3 className="text-lg font-bold text-[#0f2238] dark:text-[#e8eef5]">
              {plan.name}
            </h3>
            {season ? (
              <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs">
                <span className="line-through opacity-60">
                  {formatCLP(plan.basePrice)}
                </span>
                <span className="font-bold" style={{ color: accentColor }}>
                  {priceLabel} {plan.suffix}
                </span>
              </p>
            ) : (
              <p className="text-xs text-[#3b5573] dark:text-[#b8cbe0]">
                {priceLabel} {plan.suffix}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar modal"
            className="cursor-pointer rounded-lg p-1.5 text-[#3b5573] transition hover:bg-[#e8eef5] hover:text-[#0f2238] dark:text-[#b8cbe0] dark:hover:bg-[#101c2b] dark:hover:text-[#e8eef5]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Pestañas */}
        <div className="grid grid-cols-2 border-b border-[#c5d4e6] bg-[#dde6f0] p-1 dark:border-[#2a4361] dark:bg-[#101c2b]">
          <button
            type="button"
            onClick={() => setActiveTab("condiciones")}
            className={`cursor-pointer rounded-lg py-2 text-xs font-semibold transition sm:text-sm ${
              activeTab === "condiciones"
                ? "bg-[#f4f7fb] text-blue-700 shadow-xs dark:bg-[#17283d] dark:text-sky-400"
                : "text-[#3b5573] hover:text-[#0f2238] dark:text-[#b8cbe0] dark:hover:text-[#e8eef5]"
            }`}
          >
            Condiciones
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("ejemplo")}
            className={`cursor-pointer rounded-lg py-2 text-xs font-semibold transition sm:text-sm ${
              activeTab === "ejemplo"
                ? "bg-[#f4f7fb] text-blue-700 shadow-xs dark:bg-[#17283d] dark:text-sky-400"
                : "text-[#3b5573] hover:text-[#0f2238] dark:text-[#b8cbe0] dark:hover:text-[#e8eef5]"
            }`}
          >
            Ejemplo en vivo
          </button>
        </div>

        {/* Contenido scrolleable */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5 text-sm">
          {activeTab === "condiciones" ? (
            <>
              {season && (
                <div className="rounded-xl border border-[#c5d4e6] bg-[#e8eef5] p-3.5 text-xs dark:border-[#2a4361] dark:bg-[#101c2b]">
                  <p className="font-semibold" style={{ color: accentColor }}>
                    Promoción {season.nombre} (-{season.descuento}% OFF):{" "}
                    {priceLabel} CLP
                  </p>
                  <p className="mt-1 text-[#3b5573] dark:text-[#b8cbe0]">
                    Precio promocional aplicado por la temporada vigente (precio base{" "}
                    {formatCLP(plan.basePrice)} CLP).
                  </p>
                </div>
              )}

              <div className="rounded-xl border border-sky-200 bg-sky-50 p-3.5 dark:border-[#2a4361] dark:bg-[#101c2b]">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-sky-400" />
                  <p className="text-xs leading-relaxed text-[#0f2238] dark:text-[#e8eef5]">
                    <strong>Modalidad 50/50:</strong> 50% de abono para iniciar el desarrollo
                    y 50% contra entrega (con tu sitio/sistema ya probado y funcionando).
                  </p>
                </div>
              </div>

              <div>
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#3b5573] dark:text-[#b8cbe0]">
                  Qué incluye este plan
                </h4>
                <ul className="space-y-2">
                  {plan.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-[#3b5573] sm:text-sm dark:text-[#b8cbe0]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#c5d4e6] bg-[#e8eef5] p-3.5 text-xs leading-relaxed text-[#3b5573] dark:border-[#2a4361] dark:bg-[#101c2b] dark:text-[#b8cbe0]">
                <strong className="text-[#0f2238] dark:text-[#e8eef5]">
                  Exclusividad mensual (100% opcional):
                </strong>{" "}
                No es obligatoria. Si en algún momento decides contratar acompañamiento
                mensual para cambios continuos y monitoreo, puedes activarlo o cancelarlo
                cuando quieras sin permanencia (al cancelar se da de baja el servicio, sin
                reembolsos por el período en curso).
              </div>
            </>
          ) : (
            <div className="space-y-4">
              {plan.id === "landing" && (
                <div className="rounded-xl border border-[#c5d4e6] bg-[#e8eef5] p-4 dark:border-[#2a4361] dark:bg-[#101c2b]">
                  <div className="mb-3 flex items-center justify-between border-b border-[#c5d4e6] pb-2 dark:border-[#2a4361]">
                    <span className="text-xs font-bold text-[#0f2238] dark:text-[#e8eef5]">
                      Tu Negocio (Vista única)
                    </span>
                    <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-semibold text-blue-700 dark:bg-sky-400/15 dark:text-sky-400">
                      Responsive
                    </span>
                  </div>
                  <div className="space-y-2.5 text-center">
                    <div className="mx-auto h-3 w-2/3 rounded bg-[#c5d4e6] dark:bg-[#2a4361]" />
                    <div className="mx-auto h-2 w-1/2 rounded bg-[#dde6f0] dark:bg-[#17283d]" />
                    <div className="grid grid-cols-3 gap-2 pt-2">
                      <div className="h-12 rounded-lg bg-[#f4f7fb] p-2 shadow-xs dark:bg-[#17283d]" />
                      <div className="h-12 rounded-lg bg-[#f4f7fb] p-2 shadow-xs dark:bg-[#17283d]" />
                      <div className="h-12 rounded-lg bg-[#f4f7fb] p-2 shadow-xs dark:bg-[#17283d]" />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onPreviewFakeWsp(
                          "Hola, vi tu página web y quiero consultar por un servicio.",
                          "¡Hola! Gracias por escribirnos. ¿En qué servicio te podemos ayudar?"
                        )
                      }
                      className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-[#f8fafc] transition hover:bg-sky-600 dark:bg-sky-400 dark:text-[#0f172a] dark:hover:bg-blue-400"
                    >
                      Probar botón WhatsApp (demo)
                    </button>
                  </div>
                </div>
              )}

              {plan.id === "emprende" && (
                <div className="rounded-xl border border-[#c5d4e6] bg-[#e8eef5] p-4 dark:border-[#2a4361] dark:bg-[#101c2b]">
                  <p className="text-xs leading-relaxed text-[#3b5573] sm:text-sm dark:text-[#b8cbe0]">
                    Tus clientes eligen productos desde el catálogo, ajustan cantidades en el
                    carrito y envían el pedido listo a tu WhatsApp sin comisiones.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={goToSimulator}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-[#f8fafc] transition hover:bg-sky-600 dark:bg-sky-400 dark:text-[#0f172a] dark:hover:bg-blue-400"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                      Ir al simulador en vivo
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onPreviewFakeWsp(
                          "Hola! Pedido demo Plan Emprende:\n• 2x Producto 1 ($25.980)\n• Pago: Transferencia\nTotal: $25.980 CLP"
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#c5d4e6] bg-[#f4f7fb] px-3.5 py-2 text-xs font-semibold text-[#0f2238] transition hover:bg-[#dde6f0] dark:border-[#2a4361] dark:bg-[#17283d] dark:text-[#e8eef5] dark:hover:bg-[#1e334d]"
                    >
                      Ver WhatsApp simulado
                    </button>
                  </div>
                </div>
              )}

              {plan.id === "negocio" && (
                <div className="rounded-xl border border-[#c5d4e6] bg-[#e8eef5] p-4 dark:border-[#2a4361] dark:bg-[#101c2b]">
                  <p className="mb-3 text-xs text-[#3b5573] dark:text-[#b8cbe0]">
                    Tu marca pasa de un enlace genérico a tu propio dominio{" "}
                    <strong className="text-blue-700 dark:text-sky-400">.cl</strong> con
                    certificado SSL activo:
                  </p>
                  <div className="flex items-center gap-2 rounded-xl border border-[#c5d4e6] bg-[#f4f7fb] px-3 py-2.5 shadow-xs dark:border-[#2a4361] dark:bg-[#17283d]">
                    <Lock
                      className={`h-4 w-4 shrink-0 transition-colors duration-300 ${
                        domainStep === 1 ? "text-emerald-600 dark:text-emerald-400" : "text-slate-400"
                      }`}
                    />
                    <span className="truncate font-mono text-xs font-semibold text-[#0f2238] sm:text-sm dark:text-sky-300">
                      {domainStep === 0
                        ? "tunegocio.vercel.app"
                        : "https://www.tunegocio.cl"}
                    </span>
                    <span className="ml-auto rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                      {domainStep === 1 ? "SSL Activo" : "Migrando..."}
                    </span>
                  </div>
                </div>
              )}

              {plan.id === "sistema" && (
                <div className="rounded-xl border border-[#c5d4e6] bg-[#e8eef5] p-4 dark:border-[#2a4361] dark:bg-[#101c2b]">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0f2238] dark:text-[#e8eef5]">
                      Panel de Administración
                    </span>
                    <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[10px] font-semibold text-blue-700 dark:bg-sky-400/15 dark:text-sky-400">
                      Sesión: Admin
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-lg border border-[#c5d4e6] bg-[#f4f7fb] p-2.5 dark:border-[#2a4361] dark:bg-[#17283d]">
                      <Package className="mb-1 h-3.5 w-3.5 text-blue-700 dark:text-sky-400" />
                      <p className="text-[10px] text-[#3b5573] dark:text-[#b8cbe0]">
                        Productos
                      </p>
                      <p className="text-sm font-bold text-[#0f2238] dark:text-[#e8eef5]">
                        128
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#c5d4e6] bg-[#f4f7fb] p-2.5 dark:border-[#2a4361] dark:bg-[#17283d]">
                      <Database className="mb-1 h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                      <p className="text-[10px] text-[#3b5573] dark:text-[#b8cbe0]">
                        Stock bajo
                      </p>
                      <p className="text-sm font-bold text-[#0f2238] dark:text-[#e8eef5]">
                        4
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#c5d4e6] bg-[#f4f7fb] p-2.5 dark:border-[#2a4361] dark:bg-[#17283d]">
                      <ShoppingBag className="mb-1 h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <p className="text-[10px] text-[#3b5573] dark:text-[#b8cbe0]">
                        Pedidos hoy
                      </p>
                      <p className="text-sm font-bold text-[#0f2238] dark:text-[#e8eef5]">
                        19
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {["Base de datos", "Login seguro", "Reportes PDF", "Correos"].map(
                      (badge) => (
                        <span
                          key={badge}
                          className="rounded-md border border-[#c5d4e6] bg-[#f4f7fb] px-2 py-0.5 text-[11px] font-medium text-[#3b5573] dark:border-[#2a4361] dark:bg-[#17283d] dark:text-[#b8cbe0]"
                        >
                          {badge}
                        </span>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer del modal: Cotizar este plan -> WhatsApp REAL */}
        <div className="border-t border-[#c5d4e6] px-5 py-3.5 dark:border-[#2a4361]">
          <a
            href={buildWhatsappUrl(wspMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-[#f8fafc] transition hover:bg-sky-600 dark:bg-sky-400 dark:text-[#0f172a] dark:hover:bg-blue-400"
          >
            <MessageCircle className="h-4 w-4" />
            Cotizar este plan
          </a>
        </div>
      </div>
    </div>
  );
}
