import { useState, type FormEvent } from "react";
import { ChevronDown, HelpCircle, Send, X } from "lucide-react";
import { buildWhatsappUrl } from "../data/contact";
import { FAQS } from "../data/faq";

interface FaqDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FaqDrawer({ isOpen, onClose }: FaqDrawerProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [faqQuestion, setFaqQuestion] = useState("");
  const [faqEmail, setFaqEmail] = useState("");
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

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
    <div
      className="fixed inset-0 z-50 flex items-center justify-end bg-black/50 backdrop-blur-xs sm:justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Preguntas frecuentes"
      onClick={onClose}
    >
      <div
        className="flex h-full max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl border border-[#c5d4e6] bg-[#f4f7fb] text-[#0f2238] shadow-xl sm:h-auto sm:rounded-2xl dark:border-[#2a4361] dark:bg-[#17283d] dark:text-[#e8eef5]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera */}
        <div className="flex items-center justify-between border-b border-[#c5d4e6] px-5 py-4 dark:border-[#2a4361]">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-blue-700 dark:text-sky-400" />
            <h2 className="text-base font-bold text-[#0f2238] sm:text-lg dark:text-[#e8eef5]">
              Preguntas frecuentes
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar preguntas frecuentes"
            className="cursor-pointer rounded-lg p-1.5 text-[#3b5573] transition hover:bg-[#e8eef5] hover:text-[#0f2238] dark:text-[#b8cbe0] dark:hover:bg-[#101c2b] dark:hover:text-[#e8eef5]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Contenido scrolleable */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {/* Acordeón */}
          <div className="space-y-2">
            {FAQS.map((faq, index) => {
              const isOpenItem = openFaq === index;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-xl border border-[#c5d4e6] bg-[#e8eef5] dark:border-[#2a4361] dark:bg-[#101c2b]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpenItem ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-xs font-semibold text-[#0f2238] transition hover:bg-[#dde6f0] sm:text-sm dark:text-[#e8eef5] dark:hover:bg-[#1e334d]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-blue-700 transition-transform dark:text-sky-400 ${
                        isOpenItem ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpenItem && (
                    <div className="border-t border-[#c5d4e6] px-4 py-3 text-xs leading-relaxed text-[#3b5573] sm:text-sm dark:border-[#2a4361] dark:text-[#b8cbe0]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Formulario "¿Tienes otra duda?" -> WhatsApp REAL */}
          <form
            onSubmit={handleFaqSubmit}
            className="rounded-xl border border-[#c5d4e6] bg-[#e8eef5] p-4 dark:border-[#2a4361] dark:bg-[#101c2b]"
          >
            <h3 className="text-sm font-bold text-[#0f2238] dark:text-[#e8eef5]">
              ¿Tienes otra duda?
            </h3>
            <p className="mt-1 text-xs text-[#3b5573] dark:text-[#b8cbe0]">
              Escríbela aquí y se abrirá WhatsApp con tu consulta lista para enviar.
            </p>

            <div className="mt-3 space-y-3">
              <textarea
                required
                rows={3}
                value={faqQuestion}
                onChange={(e) => setFaqQuestion(e.target.value)}
                placeholder="Ej: ¿Se puede agregar pago con transferencia o despacho?"
                className="w-full rounded-xl border border-[#c5d4e6] bg-[#f4f7fb] px-3 py-2 text-sm text-[#0f2238] placeholder-[#3b5573]/60 outline-none transition focus:border-blue-700 dark:border-[#2a4361] dark:bg-[#17283d] dark:text-[#e8eef5] dark:placeholder-[#b8cbe0]/60 dark:focus:border-sky-400"
              />

              <input
                type="email"
                value={faqEmail}
                onChange={(e) => setFaqEmail(e.target.value)}
                placeholder="Tu correo (opcional)"
                className="w-full rounded-xl border border-[#c5d4e6] bg-[#f4f7fb] px-3 py-2 text-sm text-[#0f2238] placeholder-[#3b5573]/60 outline-none transition focus:border-blue-700 dark:border-[#2a4361] dark:bg-[#17283d] dark:text-[#e8eef5] dark:placeholder-[#b8cbe0]/60 dark:focus:border-sky-400"
              />

              <button
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-[#f8fafc] transition hover:bg-sky-600 dark:bg-sky-400 dark:text-[#0f172a] dark:hover:bg-blue-400"
              >
                <Send className="h-4 w-4" />
                Enviar por WhatsApp
              </button>

              {sent && (
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  ¡Listo! Se abrió WhatsApp con tu pregunta lista para enviar.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
