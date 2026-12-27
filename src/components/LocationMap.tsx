import { MapPin, MessageCircle } from "lucide-react";
import { buildWhatsappUrl } from "../data/contact";

export function LocationMap() {
  const scheduleUrl = buildWhatsappUrl(
    "Hola JMR Tech, me gustaría agendar una reunión remota."
  );

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[#c5d4e6] bg-[#f4f7fb] p-5 sm:p-6 dark:border-[#2a4361] dark:bg-[#17283d]">
      <div>
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-100 text-blue-700 dark:bg-sky-400/15 dark:text-sky-400">
            <MapPin className="h-4 w-4" />
          </div>
          <h3 className="text-base font-bold text-[#0f2238] dark:text-[#e8eef5]">
            Base en Talagante, Región Metropolitana
          </h3>
        </div>

        <p className="mb-4 text-xs leading-relaxed text-[#3b5573] sm:text-sm dark:text-[#b8cbe0]">
          Atención 100% online con agenda remota para todo Chile (videollamada o
          WhatsApp).
        </p>
      </div>

      <div className="space-y-4">
        <div className="overflow-hidden rounded-xl border border-[#c5d4e6] dark:border-[#2a4361]">
          <iframe
            title="Mapa de Talagante, Región Metropolitana, Chile"
            src="https://maps.google.com/maps?q=Talagante,Chile&t=&z=13&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-56 w-full border-0 grayscale-[15%] sm:h-64"
          />
        </div>

        <a
          href={scheduleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-xs font-bold text-[#f8fafc] transition hover:bg-sky-600 sm:text-sm dark:bg-sky-400 dark:text-[#0f172a] dark:hover:bg-blue-400"
        >
          <MessageCircle className="h-4 w-4" />
          Agendar reunión remota
        </a>
      </div>
    </div>
  );
}
