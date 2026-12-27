import { Check, MessageCircle } from "lucide-react";
import { calcularPrecio, type Temporada } from "../config/temporadas";
import { buildWhatsappUrl } from "../data/contact";
import { PLANS } from "../data/plans";

interface PlansProps {
  temporada: Temporada;
}

export function Plans({ temporada }: PlansProps) {
  return (
    <section id="precios" className="border-t border-slate-800/70 px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white">Planes a tu medida</h2>
          <p className="mt-2 text-slate-400">
            Elige la base que necesita tu negocio. Cambios o mejoras posteriores desde $15.000 CLP.
          </p>

          {temporada.descuento > 0 && (
            <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
              {temporada.personajePlanes && (
                <img
                  src={temporada.personajePlanes}
                  alt={temporada.nombre}
                  className="h-24 w-24 object-contain sm:h-28 sm:w-28"
                  style={{ filter: "drop-shadow(0 0 18px var(--accent))" }}
                />
              )}
              <div className="text-center sm:text-left">
                <span
                  className="inline-block rounded-full px-3 py-1 text-xs font-bold"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--btn-text)",
                  }}
                >
                  {temporada.icono} {Math.round(temporada.descuento * 100)}% OFF activo
                </span>
                {temporada.textoPoder && (
                  <p className="mt-1.5 text-sm text-slate-300">{temporada.textoPoder}</p>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => {
            const precio = calcularPrecio(plan.basePrice, temporada.descuento);
            return (
              <div
                key={plan.name}
                className="flex flex-col justify-between rounded-2xl border p-7 transition-transform hover:-translate-y-1"
                style={{
                  backgroundColor: "var(--card-bg)",
                  borderColor: plan.highlight
                    ? "var(--accent)"
                    : "var(--border-accent)",
                  boxShadow: plan.highlight ? "var(--glow)" : undefined,
                }}
              >
                <div>
                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">{plan.description}</p>

                  <div className="mt-5">
                    {precio.tieneDescuento ? (
                      <div className="flex flex-col">
                        <span className="precio-borrado w-fit text-sm">
                          {precio.original}
                        </span>
                        <span className="precio-nuevo mt-1 text-3xl font-extrabold">
                          {plan.desde ? `Desde ${precio.final}` : precio.final}
                        </span>
                      </div>
                    ) : (
                      <span className="text-3xl font-extrabold text-white">
                        {plan.desde ? `Desde ${precio.original}` : precio.original}
                      </span>
                    )}
                    <p className="mt-1 text-xs text-slate-400">{plan.suffix}</p>
                  </div>

                  <ul className="mt-6 space-y-2.5">
                    {plan.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: "var(--accent)" }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWhatsappUrl(`Hola JMR Tech, me interesa el plan "${plan.name}".`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
                    plan.highlight
                      ? "hover:opacity-90"
                      : "border border-slate-700 bg-slate-800 text-white hover:bg-slate-700"
                  }`}
                  style={
                    plan.highlight
                      ? {
                          backgroundColor: "var(--accent)",
                          color: "var(--btn-text)",
                        }
                      : undefined
                  }
                >
                  <MessageCircle className="h-4 w-4" />
                  {plan.cta}
                </a>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-slate-400">
          ¿Necesitas algo distinto? Escríbeme y armamos un presupuesto según tus funciones.
        </p>

        <p className="mt-3 text-center text-xs text-slate-500">
          Los plazos de entrega son variables según la complejidad del proyecto, la
          recepción del material (fotos, textos y precios) y la agenda disponible. La
          fecha estimada se confirma al momento de cotizar y no se garantiza entrega en
          un fin de semana.
        </p>
      </div>
    </section>
  );
}
