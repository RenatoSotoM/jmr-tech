import { Check, CreditCard, ShieldCheck, Sparkles } from "lucide-react";

const ONE_TIME_POINTS = [
  "Modelo base por defecto en todos los planes.",
  "Pagas una sola vez y tu sitio o sistema queda listo y funcionando.",
  "Sin cobros mensuales ni cargos obligatorios ocultos.",
  "Cualquier cambio futuro se cotiza aparte solo si tú lo solicitas.",
];

const OPTIONAL_MONTHLY_POINTS = [
  "100% opcional y a decisión del cliente, nunca obligatorio.",
  "Soporte prioritario y acompañamiento directo.",
  "Cambios continuos de precios, fotos, textos y horarios.",
  "Sin permanencia: cancelas cuando quieras (al cancelar se da de baja el servicio, sin reembolsos por el período en curso).",
];


export function NoticeAndTerms() {
  return (
    <section id="modalidad" className="border-t border-slate-800/70 px-5 py-20">
      <div className="mx-auto max-w-6xl space-y-10">
        {/* A. Aviso de Modalidad de Trabajo */}
        <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-[#0b1120] via-[#0f172a] to-[#0b1120] p-6 shadow-lg shadow-cyan-500/5 sm:p-7">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Condiciones claras desde el inicio
              </span>
              <p className="mt-1 text-base font-semibold leading-relaxed text-white sm:text-lg">
                Modalidad de trabajo: 50% de abono para iniciar el desarrollo y 50% contra
                entrega (con tu sitio/sistema ya probado y funcionando).
              </p>
            </div>
          </div>
        </div>

        {/* B. Exclusividad al cliente (Mensualidad 100% opcional) */}
        <div>
          <div className="mb-8 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-400">
              <Sparkles className="h-3.5 w-3.5" />
              Transparencia total
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
              Exclusividad al cliente
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Trabajamos sin mensualidades obligatorias. Tú eliges si prefieres quedarte con
              el pago único o sumar acompañamiento mensual cuando lo necesites.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Tarjeta 1 — Pago único (Sin mensualidades) */}
            <article className="flex flex-col justify-between rounded-2xl border border-cyan-500/30 bg-slate-900/70 p-7">
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                    <CreditCard className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-400">
                    Modelo base
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white">
                  Pago único (Sin mensualidades)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Es el modelo base por defecto. Pagas una sola vez y tu sitio o sistema
                  queda listo y funcionando, sin cobros obligatorios. Cualquier cambio
                  futuro se cotiza solo si lo solicitas.
                </p>

                <ul className="mt-6 space-y-2.5">
                  {ONE_TIME_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Tarjeta 2 — Exclusividad y acompañamiento mensual (Opcional) */}
            <article className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0b1120]/90 p-7">
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-cyan-400">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-semibold text-slate-300">
                    100% Opcional
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white">
                  Exclusividad y acompañamiento mensual (Opcional)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
  No es obligatorio y queda 100% a decisión del cliente. Si en algún
  momento quieres sumar una mensualidad para tener soporte prioritario,
  cambios continuos (precios, fotos, textos, horarios), monitoreo y
  mejoras, lo activas o cancelas cuando quieras, sin permanencia. Al
  cancelar se da de baja el servicio, sin reembolsos por el período en
  curso.
</p>


                <ul className="mt-6 space-y-2.5">
                  {OPTIONAL_MONTHLY_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
