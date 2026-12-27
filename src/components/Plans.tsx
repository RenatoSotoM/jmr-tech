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
      className="border-t border-[#c5d4e6] px-4 py-12 sm:px-5 sm:py-16 dark:border-[#2a4361]"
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

          <h2 className="text-2xl font-bold tracking-tight text-[#0f2238] sm:text-3xl dark:text-[#e8eef5]">
            {season ? "Promociones" : "Planes"}
          </h2>

          <p className="mt-1.5 text-sm text-[#3b5573] dark:text-[#b8cbe0]">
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
                    ? "border-blue-700 bg-[#f4f7fb] dark:border-sky-400 dark:bg-[#17283d]"
                    : "border-[#c5d4e6] bg-[#f4f7fb] dark:border-[#2a4361] dark:bg-[#17283d]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#0f2238] dark:text-[#e8eef5]">
                      {plan.name}
                    </h3>
                    {plan.highlight && (
                      <span className="shrink-0 rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 dark:bg-sky-400/15 dark:text-sky-400">
                        Más elegido
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-xs leading-relaxed text-[#3b5573] dark:text-[#b8cbe0]">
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
                      <span className="text-2xl font-extrabold text-[#0f2238] sm:text-3xl dark:text-[#e8eef5]">
                        {priceLabel}
                      </span>
                    )}
                    <p className="mt-0.5 text-xs text-[#3b5573] dark:text-[#b8cbe0]">
                      {plan.suffix}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-2">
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

                <div className="mt-5 flex flex-col gap-2">
                  <a
                    href={buildWhatsappUrl(wspMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                      plan.highlight
                        ? "bg-blue-700 text-[#f8fafc] hover:bg-sky-600 dark:bg-sky-400 dark:text-[#0f172a] dark:hover:bg-blue-400"
                        : "bg-sky-600 text-[#f8fafc] hover:bg-blue-700 dark:bg-sky-400 dark:text-[#0f172a] dark:hover:bg-blue-400"
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Cotizar
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan)}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#c5d4e6] bg-[#e8eef5] px-4 py-2 text-xs font-semibold text-[#0f2238] transition hover:bg-[#dde6f0] sm:text-sm dark:border-[#2a4361] dark:bg-[#101c2b] dark:text-[#e8eef5] dark:hover:bg-[#1e334d]"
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
