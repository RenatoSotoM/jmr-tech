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
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[#c5d4e6] bg-[#f4f7fb] p-5 sm:p-6 dark:border-[#2a4361] dark:bg-[#17283d]">
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#c5d4e6] bg-[#e8eef5] sm:h-24 sm:w-24 dark:border-[#2a4361] dark:bg-[#101c2b]">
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
            <span className="text-2xl font-extrabold tracking-tight text-blue-700 dark:text-sky-400">
              RS
            </span>
          )}
        </div>

        <div className="text-center sm:text-left">
          <span className="inline-block rounded-full border border-[#c5d4e6] bg-[#e8eef5] px-2.5 py-0.5 text-[11px] font-semibold text-sky-600 dark:border-[#2a4361] dark:bg-[#101c2b] dark:text-sky-400">
            Quién está detrás
          </span>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-[#0f2238] sm:text-2xl dark:text-[#e8eef5]">
            Renato Soto
          </h2>
          <p className="text-xs font-medium text-blue-700 dark:text-sky-400">
            Ingeniero en Informática (UBO) · Owner de JMR Tech
          </p>
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-[#3b5573] sm:text-sm dark:text-[#b8cbe0]">
        Trabajo directo contigo, sin intermediarios ni letra chica. Tengo experiencia en
        IBM Consulting viendo sistemas para Banco Itaú, y hoy ayudo a emprendedores y pymes
        a tener su web rápida, clara y sin comisiones por venta.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-bold text-[#f8fafc] transition hover:bg-sky-600 dark:bg-sky-400 dark:text-[#0f172a] dark:hover:bg-blue-400"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          WhatsApp
        </a>

        <a
          href={CONTACT.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#c5d4e6] bg-[#e8eef5] px-3.5 py-2 text-xs font-semibold text-[#0f2238] transition hover:bg-[#dde6f0] dark:border-[#2a4361] dark:bg-[#101c2b] dark:text-[#e8eef5] dark:hover:bg-[#1e334d]"
        >
          <InstagramIcon className="h-3.5 w-3.5" />
          {CONTACT.instagramHandle}
        </a>

        <a
          href={`mailto:${CONTACT.email}`}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#c5d4e6] bg-[#e8eef5] px-3.5 py-2 text-xs font-semibold text-[#0f2238] transition hover:bg-[#dde6f0] dark:border-[#2a4361] dark:bg-[#101c2b] dark:text-[#b8cbe0] dark:hover:bg-[#1e334d]"
        >
          <Mail className="h-3.5 w-3.5" />
          {CONTACT.email}
        </a>
      </div>
    </div>
  );
}
