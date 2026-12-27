import { useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { PROJECTS } from "../data/projects";

interface PortfolioProps {
  whatsappUrl: string;
}

export function Portfolio({ whatsappUrl }: PortfolioProps) {
  const [projectIndex, setProjectIndex] = useState(0);

  const nextProject = () =>
    setProjectIndex((prev) => (prev + 1) % PROJECTS.length);

  const prevProject = () =>
    setProjectIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);

  const activeProject = PROJECTS[projectIndex];

  return (
    <section id="portafolio" className="border-t border-slate-800/70 px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Casos de éxito
            </h2>
            <p className="mt-2 text-slate-400">
              Proyectos reales funcionando. Usa las flechas para recorrer los negocios
              que confían en JMR Tech.
            </p>
          </div>

          {PROJECTS.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevProject}
                aria-label="Proyecto anterior"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-200 transition hover:border-cyan-500/60 hover:text-cyan-300"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="min-w-[3.5rem] text-center text-xs font-medium text-slate-400">
                {projectIndex + 1} / {PROJECTS.length}
              </span>
              <button
                type="button"
                onClick={nextProject}
                aria-label="Siguiente proyecto"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-200 transition hover:border-cyan-500/60 hover:text-cyan-300"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Tarjeta activa del carrusel */}
          <article
            key={activeProject.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition hover:border-cyan-500/30"
          >
            <div>
              {activeProject.image && (
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="mb-5 h-52 w-full rounded-xl border border-slate-800 object-cover object-top"
                />
              )}

              <span className="inline-block rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
                {activeProject.category}
              </span>

              <h3 className="mt-4 text-2xl font-bold text-white">
                {activeProject.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {activeProject.description}
              </p>

              <ul className="mt-5 space-y-2">
                {activeProject.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {activeProject.testimonial && (
                <blockquote className="mt-6 rounded-xl border border-slate-800 bg-[#0b1120]/70 p-4 text-xs italic text-slate-300">
                  “{activeProject.testimonial.quote}”
                  <footer className="mt-1.5 not-italic font-semibold text-cyan-400">
                    — {activeProject.testimonial.author}
                  </footer>
                </blockquote>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-2">
              <a
                href={activeProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Ver página en vivo
                <ExternalLink className="h-4 w-4" />
              </a>

              {PROJECTS.length > 1 && (
                <div className="flex items-center gap-1.5">
                  {PROJECTS.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setProjectIndex(idx)}
                      aria-label={`Ver ${p.title}`}
                      className={`h-2 cursor-pointer rounded-full transition-all ${
                        idx === projectIndex
                          ? "w-6 bg-cyan-400"
                          : "w-2 bg-slate-700 hover:bg-slate-500"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </article>

          {/* Tarjeta para el próximo cliente */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-8 text-center">
            <div className="mb-4 rounded-full bg-cyan-500/10 p-3 text-cyan-400">
              <Sparkles className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Tu negocio puede estar aquí</h3>
            <p className="mt-2 max-w-sm text-sm text-slate-400">
              ¿Vendes productos por WhatsApp o Instagram? Armemos tu catálogo web para
              que recibas pedidos más rápido y con imagen profesional.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-5 py-2.5 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
            >
              <MessageCircle className="h-4 w-4" />
              Quiero mi catálogo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
