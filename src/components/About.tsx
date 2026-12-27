import { useState } from "react";
import { Check, Mail, MessageCircle } from "lucide-react";
import { CONTACT } from "../data/contact";
import { InstagramIcon } from "./InstagramIcon";

interface AboutProps {
  whatsappUrl: string;
}

export function About({ whatsappUrl }: AboutProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="nosotros" className="border-t border-slate-800/70 px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <div
          className="grid grid-cols-1 items-center gap-8 rounded-3xl border p-6 md:grid-cols-12 md:p-10"
          style={{
            backgroundColor: "var(--card-bg)",
            borderColor: "var(--border-accent)",
            boxShadow: "var(--glow)",
          }}
        >
          {/* Foto */}
          <div className="flex justify-center md:col-span-4">
            <div
              className="relative h-56 w-56 overflow-hidden rounded-2xl border-2 sm:h-64 sm:w-64"
              style={{ borderColor: "var(--border-accent)" }}
            >
              <img
                src="/img/renato.jpg"
                alt="Renato Soto - Owner de JMR Tech"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Bio + Datos de contacto */}
          <div className="space-y-5 text-center md:col-span-8 md:text-left">
            <div>
              <span
                className="inline-block rounded-full border px-3 py-1 text-xs font-semibold"
                style={{
                  borderColor: "var(--border-accent)",
                  color: "var(--accent)",
                }}
              >
                Sobre nosotros
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
                Renato Soto
              </h2>
              <p className="mt-1 text-sm font-medium" style={{ color: "var(--accent)" }}>
                Ingeniero en Informática (egresado UBO) · Owner de JMR Tech
              </p>
            </div>

            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              En <strong className="text-white">JMR Tech</strong> ayudo a pymes y emprendedores en Chile a digitalizar su negocio con páginas web rápidas, claras y sin comisiones por venta. Cuento con experiencia en IBM Consulting trabajando en proyectos para el sector financiero (Banco Itaú), lo que me permite entregar soluciones ordenadas, seguras y adaptadas a lo que realmente necesitas, con trato directo desde la idea hasta la publicación.
            </p>

            {/* Botones de contacto directo */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1 md:justify-start">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition hover:opacity-90"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--btn-text)",
                }}
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>

              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <InstagramIcon className="h-4 w-4" />
                {CONTACT.instagramHandle}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-slate-800"
              >
                {copied ? (
                  <Check className="h-4 w-4" style={{ color: "var(--accent)" }} />
                ) : (
                  <Mail className="h-4 w-4" />
                )}
                <span>{copied ? "Correo copiado" : CONTACT.email}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
