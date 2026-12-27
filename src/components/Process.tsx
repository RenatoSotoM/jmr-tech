import { useState } from "react";
import { Check } from "lucide-react";
import { PROCESS_STEPS } from "../data/process";

export function Process() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const current = PROCESS_STEPS[activeStep];
  const CurrentIcon = current.icon;

  return (
    <section id="proceso" className="border-t border-slate-800/70 px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-white">Cómo trabajamos</h2>
          <p className="mt-2 text-slate-400">
            Haz clic en cada paso para ver en detalle cómo avanzamos con tu proyecto.
          </p>
        </div>

        {/* Pasos seleccionables */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, index) => {
            const isActive = activeStep === index;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(index)}
                className={`group relative flex cursor-pointer flex-col items-start rounded-2xl border p-6 text-left transition-all duration-300 ${
                  isActive
                    ? "-translate-y-1 border-cyan-500/70 bg-slate-900/90 shadow-lg shadow-cyan-500/10"
                    : "border-slate-800 bg-slate-900/40 hover:border-cyan-500/40 hover:bg-slate-900/70"
                }`}
              >
                <div className="mb-4 flex w-full items-center justify-between">
                  <div
                    className={`rounded-xl p-2 transition-colors ${
                      isActive
                        ? "bg-cyan-500/20 text-cyan-300"
                        : "bg-slate-800/70 text-cyan-400 group-hover:bg-cyan-500/10"
                    }`}
                  >
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`text-xs font-bold tracking-wider transition-colors ${
                      isActive ? "text-cyan-400" : "text-slate-500"
                    }`}
                  >
                    {item.step}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>

                {/* Indicador activo inferior */}
                <span
                  className={`mt-4 h-1 rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-12 bg-cyan-400"
                      : "w-4 bg-slate-700 group-hover:w-8 group-hover:bg-cyan-500/50"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Panel de detalle dinámico */}
        <div
          key={current.step}
          className="mt-6 rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-slate-900/90 to-[#0b1120]/95 p-6 shadow-xl shadow-cyan-500/5 transition-all duration-300 md:p-8"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="max-w-xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                <CurrentIcon className="h-3.5 w-3.5" />
                Paso {current.step} de 04
              </div>
              <h3 className="text-2xl font-bold text-white">{current.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {current.details}
              </p>
            </div>

            <ul className="space-y-2.5 md:min-w-[300px]">
              {current.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-800/80 bg-slate-900/70 px-4 py-3 text-sm text-slate-200"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
