import { useEffect } from "react";
import { ShieldCheck, X } from "lucide-react";

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TERMS_SECTIONS = [
  {
    number: "1",
    title: "Forma de pago (50% / 50%)",
    points: [
      "Todo trabajo o producto a pedido se inicia con un abono del 50% mediante transferencia bancaria.",
      "El 50% restante se paga antes de la entrega final (publicación definitiva del sitio web, entrega del acceso/app o despacho/entrega del llavero NFC).",
      "No se inicia diseño, desarrollo ni armado físico sin confirmación del abono inicial.",
    ],
  },
  {
    number: "2",
    title: "Tiempos y entregables",
    points: [
      "Los plazos de entrega se confirman por WhatsApp según la carga de trabajo y una vez que el cliente envíe todo el material necesario (fotos, textos, logos o links).",
      "El producto o sitio web se desarrolla a pedido una vez confirmado el pago inicial.",
    ],
  },
  {
    number: "3",
    title: "Cambios y revisiones",
    points: [
      "Los sitios web incluyen rondas razonables de ajustes acordadas durante el desarrollo antes de la publicación final.",
      "En Llaveros NFC Personalizados, el cliente debe revisar y aprobar el diseño o los datos (foto, texto o link) antes del armado; los cambios posteriores a la aprobación o fabricación pueden tener costo adicional.",
    ],
  },
  {
    number: "4",
    title: "Cancelaciones y reembolsos",
    points: [
      "Una vez iniciado el trabajo o armado del producto a pedido, el abono del 50% no es reembolsable, ya que cubre tiempo de diseño, configuración y materiales.",
    ],
  },
  {
    number: "5",
    title: "Garantía y soporte",
    points: [
      "Sitios Web y Cotizador PWA: se entregan funcionando y probados; incluye soporte básico para corrección de errores iniciales atribuibles a JMR Tech. No cubre cambios de dominio, hosting o modificaciones solicitadas posteriormente.",
      "Llaveros NFC: se entregan probados y leyendo correctamente. La garantía no cubre daños físicos, agua, pérdida o uso indebido.",
    ],
  },
] as const;

export function TermsModal({ isOpen, onClose }: TermsModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="terms-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: "var(--bg-base)",
          borderColor: "var(--border-subtle)",
          color: "var(--text-primary)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between border-b px-5 py-4"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <ShieldCheck
              className="h-5 w-5 shrink-0"
              style={{ color: "var(--accent)" }}
            />
            <div>
              <h2 id="terms-modal-title" className="text-base font-bold">
                Términos y Condiciones
              </h2>
              <p
                className="text-[11px]"
                style={{ color: "var(--text-secondary)" }}
              >
                JMR Tech · @jmrtech.cl
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar términos y condiciones"
            className="cursor-pointer rounded-lg p-1.5 transition hover:opacity-75"
            style={{ color: "var(--text-secondary)" }}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 overflow-y-auto p-5 text-xs leading-relaxed sm:p-6 sm:text-sm">
          {TERMS_SECTIONS.map((sec) => (
            <section
              key={sec.number}
              className="rounded-xl border p-4"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <h3
                className="font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                <span style={{ color: "var(--accent)" }}>{sec.number}. </span>
                {sec.title}
              </h3>
              <ul
                className="mt-2 list-disc space-y-1.5 pl-4"
                style={{ color: "var(--text-secondary)" }}
              >
                {sec.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div
          className="flex justify-end border-t px-5 py-3"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl px-5 py-2 text-xs font-semibold transition hover:opacity-90 sm:text-sm"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-contrast)",
            }}
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
