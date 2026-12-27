import { useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { CONTACT } from "../data/contact";
import { InstagramIcon } from "./InstagramIcon";

interface AboutProps {
  whatsappUrl: string;
}

export function About({ whatsappUrl }: AboutProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="nosotros"
      className="border-t border-[#e2e8f0] px-4 py-14 sm:px-5 sm:py-16 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-[#e2e8f0] bg-white p-5 shadow-xs sm:p-8 md:grid-cols-12 dark:border-slate-800 dark:bg-[#0f172a]">
          {/* Foto con fallback limpio */}
          <div className="flex justify-center md:col-span-4">
            <div className="flex h-44 w-44 items-center justify-center overflow-hidden rounded-2xl border-2 border-sky-200 bg-[#f1f5f9] sm:h-52 sm:w-52 dark:border-cyan-500/30 dark:bg-[#0b1120]">
              {!imgError ? (
                <img
                  src="/img/renato.jpg"
                  alt="Renato Soto - Owner de JMR Tech"
                  loading="lazy"
                  decoding="async"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <span className="text-4xl font-extrabold tracking-tight text-sky-600 dark:text-cyan-400">
                  RS
                </span>
              )}
            </div>
          </div>

          {/* Bio + Contacto */}
          <div className="space-y-4 text-center md:col-span-8 md:text-left">
            <div>
              <span className="inline-block rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-400">
                Sobre nosotros
              </span>
              <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#0f172a] sm:text-3xl dark:text-white">
                Renato Soto
              </h2>
              <p className="mt-0.5 text-xs font-medium text-sky-600 sm:text-sm dark:text-cyan-400">
                Ingeniero en Informática (egresado UBO) · Owner de JMR Tech
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#334155] dark:text-slate-300">
              En <strong className="text-[#0f172a] dark:text-white">JMR Tech</strong>{" "}
              ayudo a pymes y emprendedores en Chile con soluciones digitales rápidas y sin
              comisiones por venta. Cuento con experiencia en IBM Consulting (Banco Itaú),
              asegurando trato directo desde la idea hasta la entrega.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1 md:justify-start">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-sky-700 sm:text-sm dark:bg-cyan-500 dark:text-[#0b1120] dark:hover:bg-cyan-400"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>

              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#e2e8f0] bg-[#f1f5f9] px-4 py-2.5 text-xs font-semibold text-[#0f172a] transition hover:bg-slate-200/70 sm:text-sm dark:border-slate-700 dark:bg-[#0b1120] dark:text-white dark:hover:bg-slate-800"
              >
                <InstagramIcon className="h-4 w-4" />
                {CONTACT.instagramHandle}
              </a>

              <a
                href={`mailto:${CONTACT.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[#e2e8f0] bg-[#f1f5f9] px-4 py-2.5 text-xs font-semibold text-[#0f172a] transition hover:bg-slate-200/70 sm:text-sm dark:border-slate-700 dark:bg-[#0b1120] dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Mail className="h-4 w-4" />
                {CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
