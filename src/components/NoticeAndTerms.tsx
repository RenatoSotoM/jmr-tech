import { Check, CreditCard, ShieldCheck, Sparkles } from "lucide-react";

const ONE_TIME_POINTS = [
  "Modelo base por defecto en todos los planes.",
  "Pagas una sola vez y tu sitio queda listo y funcionando.",
  "Sin cobros mensuales ni cargos obligatorios.",
  "Cambios futuros se cotizan solo si tú los solicitas.",
];

const OPTIONAL_MONTHLY_POINTS = [
  "100% voluntario y a decisión del cliente.",
  "Soporte prioritario y cambios continuos.",
  "Monitoreo, mejoras y sin permanencia.",
  "Al cancelar se da de baja el servicio, sin reembolsos por el período en curso.",
];

export function NoticeAndTerms() {
  return (
    <section
      id="condiciones"
      className="border-t border-[#e2e8f0] px-4 py-14 sm:px-5 sm:py-16 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Banner Modalidad 50/50 */}
        <div className="rounded-2xl border border-sky-200 bg-white p-5 shadow-xs sm:p-6 dark:border-cyan-500/30 dark:bg-[#0f172a]">
          <div className="flex flex-col items-start gap-3.5 sm:flex-row sm:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-600 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-600 dark:text-cyan-400">
                Condiciones claras
              </span>
              <p className="mt-1 text-sm font-semibold leading-relaxed text-[#0f172a] sm:text-base dark:text-white">
                Modalidad de trabajo: 50% de abono para iniciar el desarrollo y 50% contra
                entrega (con tu sitio/sistema ya probado y funcionando).
              </p>
            </div>
          </div>
        </div>

        {/* Dos tarjetas lado a lado */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {/* Pago único */}
          <article className="rounded-2xl border border-sky-200 bg-white p-5 sm:p-6 dark:border-cyan-500/30 dark:bg-[#0f172a]">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-cyan-500/10 dark:text-cyan-400">
                <CreditCard className="h-4 w-4" />
              </div>
              <span className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-400">
                Modelo base
              </span>
            </div>

            <h3 className="text-lg font-bold text-[#0f172a] dark:text-white">
              Pago único (Sin mensualidades)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#334155] sm:text-sm dark:text-slate-300">
              Es el modelo base por defecto. Pagas una sola vez y tu sitio o sistema queda
              listo, sin cobros obligatorios.
            </p>

            <ul className="mt-4 space-y-2">
              {ONE_TIME_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-xs text-[#334155] sm:text-sm dark:text-slate-300"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-cyan-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Exclusividad y acompañamiento mensual */}
          <article className="rounded-2xl border border-[#e2e8f0] bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#0f172a]/80">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f1f5f9] text-sky-600 dark:bg-slate-800 dark:text-cyan-400">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="rounded-full border border-[#e2e8f0] bg-[#f1f5f9] px-2.5 py-0.5 text-[11px] font-semibold text-[#334155] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                100% Opcional
              </span>
            </div>

            <h3 className="text-lg font-bold text-[#0f172a] dark:text-white">
              Exclusividad y acompañamiento mensual (Opcional)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#334155] sm:text-sm dark:text-slate-300">
              100% voluntario y sin permanencia. Si decides contratarlo, al cancelar se da de
              baja el servicio, sin reembolsos por el período en curso.
            </p>

            <ul className="mt-4 space-y-2">
              {OPTIONAL_MONTHLY_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-xs text-[#334155] sm:text-sm dark:text-slate-300"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-cyan-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
