import { Check, Eye, MessageCircle } from "lucide-react";
import {
  formatCLP,
  getDiscountedPrice,
  type PromoSeason,
} from "../config/temporadas";
import { buildWhatsappUrl } from "../data/contact";
import { PLANS, type Plan } from "../data/plans";
import { PromoMascot } from "./PromoMascot";

interface PlansProps {
  season: PromoSeason | null;
  theme: "dark" | "light";
  onSelectPlan: (plan: Plan) => void;
}

export function Plans({ season, theme, onSelectPlan }: PlansProps) {
  const accentColor = season
    ? theme === "dark"
      ? season.accentHex
      : season.accentLightHex
    : undefined;

  return (
    <section
      id="planes"
      className="border-t border-[#e2e8f0] px-4 py-14 sm:px-5 sm:py-16 dark:border-slate-800/70"
    >
      <div className="relative mx-auto max-w-7xl overflow-visible">
        <PromoMascot season={season} />

        <div className="mb-8 text-center sm:mb-10">
          {season && (
            <span
              className="mb-2.5 inline-block rounded-full px-3 py-1 text-xs font-bold text-white"
              style={{ backgroundColor: accentColor }}
            >
              -{season.descuento}% OFF · {season.nombre}
            </span>
          )}

          <h2 className="text-2xl font-bold tracking-tight text-[#0f172a] sm:text-3xl dark:text-white">
            {season ? "Promociones" : "Planes"}
          </h2>

          <p className="mt-1.5 text-sm text-[#334155] dark:text-slate-400">
            {season
              ? `Aprovecha el ${season.descuento}% de descuento por ${season.nombre}, sin comisiones por venta.`
              : "Elige la base que necesita tu negocio, sin comisiones por venta."}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => {
            const finalPrice = season
              ? getDiscountedPrice(plan.basePrice, season.descuento)
              : plan.basePrice;

            const priceLabel = `${plan.desde ? "Desde " : ""}${formatCLP(finalPrice)}`;
            const wspMessage = season
              ? `Hola JMR Tech, me interesa la promoción ${season.nombre} (-${season.descuento}% OFF) para "${plan.name}" (${priceLabel} CLP).`
              : `Hola JMR Tech, me interesa el plan "${plan.name}".`;

            return (
              <article
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl border p-4 transition sm:p-5 ${
                  plan.highlight
                    ? "border-sky-500 bg-white shadow-md shadow-sky-500/10 dark:border-cyan-500/60 dark:bg-[#0f172a] dark:shadow-cyan-500/10"
                    : "border-[#e2e8f0] bg-white dark:border-slate-800 dark:bg-[#0f172a]/90"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#0f172a] dark:text-white">
                      {plan.name}
                    </h3>
                    {plan.highlight && (
                      <span className="shrink-0 rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:bg-cyan-500/15 dark:text-cyan-400">
                        Destacado
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-xs leading-relaxed text-[#334155] dark:text-slate-400">
                    {plan.description}
                  </p>

                  <div className="mt-4">
                    {season ? (
                      <div className="flex flex-col">
                        <span className="text-xs line-through opacity-60">
                          {formatCLP(plan.basePrice)} CLP
                        </span>
                        <span
                          className="mt-0.5 text-2xl font-extrabold sm:text-3xl"
                          style={{ color: accentColor }}
                        >
                          {priceLabel}
                        </span>
                      </div>
                    ) : (
                      <span className="text-2xl font-extrabold text-[#0f172a] sm:text-3xl dark:text-white">
                        {priceLabel}
                      </span>
                    )}
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {plan.suffix}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {plan.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#334155] sm:text-sm dark:text-slate-300"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-col gap-2">
                  <a
                    href={buildWhatsappUrl(wspMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                      plan.highlight
                        ? "bg-sky-600 text-white hover:bg-sky-700 dark:bg-cyan-500 dark:text-[#0b1120] dark:hover:bg-cyan-400"
                        : "bg-[#0f172a] text-white hover:bg-slate-800 dark:bg-cyan-500 dark:text-[#0b1120] dark:hover:bg-cyan-400"
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Cotizar
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan)}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#e2e8f0] bg-[#f1f5f9] px-4 py-2 text-xs font-semibold text-[#0f172a] transition hover:bg-slate-200/70 sm:text-sm dark:border-slate-700 dark:bg-[#0b1120] dark:text-slate-200 dark:hover:border-cyan-500/40 dark:hover:text-cyan-300"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {plan.modalButtonLabel}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
