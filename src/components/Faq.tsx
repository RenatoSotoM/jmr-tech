import { useState, type FormEvent } from "react";
import { ChevronDown, Send } from "lucide-react";
import { buildWhatsappUrl } from "../data/contact";
import { FAQS } from "../data/faq";

export function Faq() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [faqQuestion, setFaqQuestion] = useState("");
  const [faqEmail, setFaqEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleFaqSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!faqQuestion.trim()) return;

    const mensaje = `Hola JMR Tech, tengo una consulta desde la web:\n\n"${faqQuestion.trim()}"${
      faqEmail.trim() ? `\n\nCorreo: ${faqEmail.trim()}` : ""
    }`;

    window.open(buildWhatsappUrl(mensaje), "_blank", "noopener,noreferrer");
    setSent(true);
    setFaqQuestion("");
    setFaqEmail("");
  };

  return (
    <section
      id="faq"
      className="border-t border-[#e2e8f0] px-4 py-14 sm:px-5 sm:py-16 dark:border-slate-800/70"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-5">
        {/* Acordeón */}
        <div className="lg:col-span-3">
          <h2 className="text-2xl font-bold tracking-tight text-[#0f172a] sm:text-3xl dark:text-white">
            Preguntas frecuentes
          </h2>
          <p className="mt-1.5 text-sm text-[#334155] dark:text-slate-400">
            Respuestas rápidas antes de partir con tu proyecto.
          </p>

          <div className="mt-6 space-y-2.5">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white dark:border-slate-800 dark:bg-[#0f172a]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left text-xs font-semibold text-[#0f172a] transition hover:bg-slate-50 sm:px-5 sm:text-sm dark:text-white dark:hover:bg-slate-800/50"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-sky-600 transition-transform dark:text-cyan-400 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#e2e8f0] px-4 py-3.5 text-xs leading-relaxed text-[#334155] sm:px-5 sm:text-sm dark:border-slate-800 dark:text-slate-300">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Tarjeta "¿Tienes otra duda?" -> WhatsApp REAL */}
        <div className="lg:col-span-2">
          <form
            onSubmit={handleFaqSubmit}
            className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-[#0f172a]"
          >
            <h3 className="text-lg font-bold text-[#0f172a] dark:text-white">
              ¿Tienes otra duda?
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#334155] dark:text-slate-400">
              Escríbela aquí y se abrirá WhatsApp con tu mensaje listo para enviarme.
            </p>

            <div className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#334155] dark:text-slate-300">
                  Tu pregunta
                </label>
                <textarea
                  required
                  rows={3}
                  value={faqQuestion}
                  onChange={(e) => setFaqQuestion(e.target.value)}
                  placeholder="Ej: ¿Se puede agregar pago con transferencia o despacho?"
                  className="w-full rounded-xl border border-[#e2e8f0] bg-[#f1f5f9] px-3 py-2 text-sm text-[#0f172a] placeholder-slate-400 outline-none transition focus:border-sky-600 dark:border-slate-700 dark:bg-[#0b1120] dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#334155] dark:text-slate-300">
                  Tu correo (opcional)
                </label>
                <input
                  type="email"
                  value={faqEmail}
                  onChange={(e) => setFaqEmail(e.target.value)}
                  placeholder="tu@correo.cl"
                  className="w-full rounded-xl border border-[#e2e8f0] bg-[#f1f5f9] px-3 py-2 text-sm text-[#0f172a] placeholder-slate-400 outline-none transition focus:border-sky-600 dark:border-slate-700 dark:bg-[#0b1120] dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-cyan-500"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-sky-700 dark:bg-cyan-500 dark:text-[#0b1120] dark:hover:bg-cyan-400"
              >
                <Send className="h-4 w-4" />
                Enviar por WhatsApp
              </button>

              {sent && (
                <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  ¡Listo! Se abrió WhatsApp con tu pregunta lista para enviar.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
