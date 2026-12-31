import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsappLink } from "../data/catalog";

export function CustomQuote() {
  const [idea, setIdea] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = idea.trim();
    const msg = trimmed
      ? `Hola JMR Tech, quiero solicitar una cotización personalizada:\n\n"${trimmed}"\n\n(Te envío mis fotos de referencia por aquí)`
      : "Hola JMR Tech, quiero solicitar una cotización personalizada. Te envío mis fotos de referencia por aquí.";

    window.open(buildWhatsappLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      className="rounded-2xl border p-5 sm:p-6"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
      >
        <div className="min-w-0">
          <h3
            className="text-base font-bold sm:text-lg"
            style={{ color: "var(--text-primary)" }}
          >
            Cotiza con nosotros
          </h3>
          <p
            className="mt-0.5 text-xs sm:text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            Cuéntanos tu idea y envíanos fotos de referencia directo por WhatsApp.
          </p>
        </div>

        <div className="flex w-full flex-col gap-2 sm:flex-row md:w-auto md:min-w-[420px]">
          <input
            type="text"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="Ej: Web catálogo + generador de cotizaciones"
            className="flex-1 rounded-xl border px-3.5 py-2.5 text-sm outline-none transition"
            style={{
              backgroundColor: "var(--bg-base)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          />
          <button
            type="submit"
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition hover:opacity-90"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-contrast)",
            }}
          >
            <MessageCircle className="h-4 w-4" />
            Cotizar por WhatsApp
          </button>
        </div>
      </form>
    </section>
  );
}
