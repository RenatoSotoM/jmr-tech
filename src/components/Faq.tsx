import { useState, type FormEvent } from "react";
import { ChevronDown, Send } from "lucide-react";
import { buildWhatsappUrl } from "../data/contact";
import { FAQS } from "../data/faq";

export function Faq() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [faqQuestion, setFaqQuestion] = useState("");
  const [faqEmail, setFaqEmail] = useState("");
  const [faqStatus, setFaqStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleFaqSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!faqQuestion.trim()) return;

    const mensaje = `Hola JMR Tech, tengo una consulta desde la web:\n\n"${faqQuestion.trim()}"${
      faqEmail.trim() ? `\n\nCorreo: ${faqEmail.trim()}` : ""
    }`;

    window.open(buildWhatsappUrl(mensaje), "_blank", "noopener,noreferrer");
    setFaqStatus("sent");
    setFaqQuestion("");
    setFaqEmail("");
  };

  return (
    <section id="faq" className="border-t border-slate-800/70 px-5 py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-5">
        {/* Acordeón */}
        <div className="lg:col-span-3">
          <h2 className="text-3xl font-bold tracking-tight text-white">
            Preguntas frecuentes
          </h2>
          <p className="mt-2 text-slate-400">
            Respuestas rápidas antes de partir con tu proyecto.
          </p>

          <div className="mt-8 space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-white transition hover:bg-slate-800/40"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      style={{ color: "var(--accent)" }}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-800/80 px-5 py-4 text-sm leading-relaxed text-slate-300">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Formulario para enviar dudas */}
        <div className="lg:col-span-2">
          <form
            onSubmit={handleFaqSubmit}
            className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6"
          >
            <h3 className="text-xl font-bold text-white">¿Tienes otra duda?</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Escríbela aquí y se abrirá tu WhatsApp con el mensaje listo para enviarme.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Tu pregunta
                </label>
                <textarea
                  required
                  rows={4}
                  value={faqQuestion}
                  onChange={(e) => setFaqQuestion(e.target.value)}
                  placeholder="Ej: ¿Se puede agregar pago con transferencia o despacho?"
                  className="w-full rounded-xl border border-slate-700 bg-[#0b1120]/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Tu correo (opcional, si quieres respuesta)
                </label>
                <input
                  type="email"
                  value={faqEmail}
                  onChange={(e) => setFaqEmail(e.target.value)}
                  placeholder="tu@correo.cl"
                  className="w-full rounded-xl border border-slate-700 bg-[#0b1120]/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-cyan-500"
                />
              </div>

              <button
                type="submit"
                disabled={faqStatus === "sending"}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition hover:opacity-90 disabled:opacity-60"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--btn-text)",
                }}
              >
                <Send className="h-4 w-4" />
                {faqStatus === "sending" ? "Enviando..." : "Enviar por WhatsApp"}
              </button>

              {faqStatus === "sent" && (
                <p className="text-xs font-medium text-emerald-400">
                  ¡Listo! Se abrió WhatsApp con tu pregunta lista para enviar.
                </p>
              )}

              {faqStatus === "error" && (
                <p className="text-xs font-medium text-rose-400">
                  No se pudo enviar. Intenta de nuevo o escríbeme por WhatsApp.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
