import { useEffect, useState } from "react";
import { CheckCheck, Loader2, Sparkles, X } from "lucide-react";

interface FakeWhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderMessage: string;
  replyMessage?: string;
}

const DEFAULT_REPLY =
  "¡Hola! Recibimos tu pedido. En unos minutos te confirmamos disponibilidad y coordinación de entrega.";

type AnimationStep = "preparing" | "sent" | "typing" | "replied";

export function FakeWhatsAppModal({
  isOpen,
  onClose,
  orderMessage,
  replyMessage = DEFAULT_REPLY,
}: FakeWhatsAppModalProps) {
  const [step, setStep] = useState<AnimationStep>("preparing");

  useEffect(() => {
    if (!isOpen) return;
    setStep("preparing");

    const t1 = window.setTimeout(() => setStep("sent"), 650);
    const t2 = window.setTimeout(() => setStep("typing"), 1350);
    const t3 = window.setTimeout(() => setStep("replied"), 2350);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [isOpen, orderMessage]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Vista previa animada de WhatsApp"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0b141a] text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Barra superior estilo chat oscuro */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-[#111b21] px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-500/20 text-xs font-bold text-cyan-400">
              TU
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Tu Negocio (Demo)</p>
              <p className="text-[11px] text-cyan-400">
                {step === "typing" ? "escribiendo..." : "en línea"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar vista previa"
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cuerpo del chat */}
        <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs sm:text-sm">
          {step === "preparing" && (
            <div className="flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-[#111b21] px-4 py-6 text-slate-300">
              <Loader2 className="h-4 w-4 animate-spin text-cyan-400" />
              <span>Armando cotización...</span>
            </div>
          )}

          {step !== "preparing" && (
            <div className="flex justify-end">
              <div className="max-w-[88%] rounded-2xl rounded-tr-sm bg-[#005c4b] px-3.5 py-2.5 text-slate-100 shadow">
                <p className="whitespace-pre-line leading-relaxed">{orderMessage}</p>
                <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-slate-300">
                  <span>Ahora</span>
                  <CheckCheck
                    className={`h-3.5 w-3.5 transition-colors duration-300 ${
                      step === "typing" || step === "replied"
                        ? "text-cyan-400"
                        : "text-slate-400"
                    }`}
                  />
                </div>
              </div>
            </div>
          )}

          {step === "typing" && (
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-tl-sm bg-[#202c33] px-3.5 py-2 text-xs italic text-slate-300">
                escribiendo...
              </div>
            </div>
          )}

          {step === "replied" && (
            <div className="flex justify-start">
              <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-[#202c33] px-3.5 py-2.5 text-slate-100 shadow">
                <p className="leading-relaxed">{replyMessage}</p>
                <p className="mt-1 text-right text-[10px] text-slate-400">Ahora</p>
              </div>
            </div>
          )}
        </div>

        {/* Nota clara de simulación */}
        <div className="flex items-center justify-between gap-2 border-t border-slate-800 bg-[#111b21] px-4 py-2.5 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5 text-cyan-400">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            Vista previa animada (sin envío real)
          </span>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg bg-slate-800 px-3 py-1 font-medium text-slate-200 transition hover:bg-slate-700"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
