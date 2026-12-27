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
      className="border-t border-[#c5d4e6] px-4 py-12 sm:px-5 sm:py-16 dark:border-[#2a4361]"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Banner Modalidad 50/50 */}
        <div className="rounded-2xl border border-[#c5d4e6] bg-[#f4f7fb] p-5 sm:p-6 dark:border-[#2a4361] dark:bg-[#17283d]">
          <div className="flex flex-col items-start gap-3.5 sm:flex-row sm:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-blue-700 dark:bg-sky-400/15 dark:text-sky-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                Condiciones claras
              </span>
              <p className="mt-1 text-sm font-semibold leading-relaxed text-[#0f2238] sm:text-base dark:text-[#e8eef5]">
                Modalidad de trabajo: 50% de abono para iniciar el desarrollo y 50% contra
                entrega (con tu sitio/sistema ya probado y funcionando).
              </p>
            </div>
          </div>
        </div>

        {/* Dos tarjetas lado a lado */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {/* Pago único */}
          <article className="rounded-2xl border border-[#c5d4e6] bg-[#f4f7fb] p-5 sm:p-6 dark:border-[#2a4361] dark:bg-[#17283d]">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-blue-700 dark:bg-sky-400/15 dark:text-sky-400">
                <CreditCard className="h-4 w-4" />
              </div>
              <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 dark:bg-sky-400/15 dark:text-sky-400">
                Modelo base
              </span>
            </div>

            <h3 className="text-lg font-bold text-[#0f2238] dark:text-[#e8eef5]">
              Pago único (Sin mensualidades)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#3b5573] sm:text-sm dark:text-[#b8cbe0]">
              Es el modelo base por defecto. Pagas una sola vez y tu sitio o sistema queda
              listo, sin cobros obligatorios.
            </p>

            <ul className="mt-4 space-y-2">
              {ONE_TIME_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-xs text-[#3b5573] sm:text-sm dark:text-[#b8cbe0]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Exclusividad y acompañamiento mensual */}
          <article className="rounded-2xl border border-[#c5d4e6] bg-[#f4f7fb] p-5 sm:p-6 dark:border-[#2a4361] dark:bg-[#17283d]">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e8eef5] text-blue-700 dark:bg-[#101c2b] dark:text-sky-400">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="rounded-full border border-[#c5d4e6] bg-[#e8eef5] px-2.5 py-0.5 text-[11px] font-semibold text-[#3b5573] dark:border-[#2a4361] dark:bg-[#101c2b] dark:text-[#b8cbe0]">
                100% Opcional
              </span>
            </div>

            <h3 className="text-lg font-bold text-[#0f2238] dark:text-[#e8eef5]">
              Exclusividad y acompañamiento mensual (Opcional)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#3b5573] sm:text-sm dark:text-[#b8cbe0]">
              100% voluntario y sin permanencia. Si decides contratarlo, al cancelar se da de
              baja el servicio, sin reembolsos por el período en curso.
            </p>

            <ul className="mt-4 space-y-2">
              {OPTIONAL_MONTHLY_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-xs text-[#3b5573] sm:text-sm dark:text-[#b8cbe0]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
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
