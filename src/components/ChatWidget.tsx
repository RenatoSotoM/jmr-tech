import { useState } from "react";
import { MessageCircle, RotateCcw, Send, X } from "lucide-react";

interface ChatWidgetProps {
  whatsappNumber: string;
  mycUrl: string;
}

interface Message {
  from: "bot" | "user";
  text: string;
  link?: { label: string; href: string };
}

const QUICK_OPTIONS = [
  { id: "precios", label: "¿Cuánto sale una página?" },
  { id: "incluye", label: "¿Qué incluye el Plan Emprende?" },
  { id: "sistema", label: "¿Hacen sistemas con login?" },
  { id: "myc", label: "Ver ejemplo de MyC" },
  { id: "wsp", label: "Hablar por WhatsApp" },
] as const;

const INITIAL_MESSAGE: Message = {
  from: "bot",
  text: "¡Hola! Soy el asistente de JMR Tech. Elige una pregunta para ayudarte rápido:",
};

export function ChatWidget({ whatsappNumber, mycUrl }: ChatWidgetProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);

  const wspUrl = (text: string) =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

  const handleOption = (id: (typeof QUICK_OPTIONS)[number]["id"], label: string) => {
    let reply: Message;

    switch (id) {
      case "precios":
        reply = {
          from: "bot",
          text: "Los valores son:\n• Plan Emprende (WSP): $120.000 CLP pago único ($150k según catálogo).\n• Plan Negocio (.cl): $180.000 CLP el primer año.\n• Sistema Completo: desde $320.000 CLP según alcance.\n\nCambios posteriores desde $15.000 CLP.",
          link: {
            label: "Cotizar por WhatsApp",
            href: wspUrl("Hola JMR Tech, me gustaría cotizar uno de los planes."),
          },
        };
        break;
      case "incluye":
        reply = {
          from: "bot",
          text: "El Plan Emprende incluye diseño adaptable a celular y PC, catálogo con carrito y pedido automático directo a tu WhatsApp, sin comisiones por venta ni mensualidades.",
        };
        break;
      case "sistema":
        reply = {
          from: "bot",
          text: "Sí. El Plan Sistema Completo incluye dominio .cl, inicio de sesión, panel para gestionar productos/stock/pedidos e integraciones a medida.",
          link: {
            label: "Cotizar sistema a medida",
            href: wspUrl("Hola JMR Tech, necesito cotizar un sistema web a medida."),
          },
        };
        break;
      case "myc":
        reply = {
          from: "bot",
          text: "Aquí puedes probar en vivo el catálogo de MyC Productos de Limpieza, con carrito persistente y envío directo a WhatsApp.",
          link: {
            label: "Abrir MyC en vivo",
            href: mycUrl,
          },
        };
        break;
      case "wsp":
        reply = {
          from: "bot",
          text: "¡Perfecto! Escríbeme directo por WhatsApp y revisamos lo que necesita tu negocio.",
          link: {
            label: "Ir a WhatsApp",
            href: wspUrl("Hola JMR Tech, me interesa cotizar una página."),
          },
        };
        break;
    }

    setMessages((prev) => [...prev, { from: "user", text: label }, reply]);
  };

  const handleReset = () => setMessages([INITIAL_MESSAGE]);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="flex h-[460px] w-[330px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0d152e] shadow-2xl shadow-black/50">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 bg-[#0a1024] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <div>
                <p className="text-sm font-bold text-white">JMR Tech</p>
                <p className="text-[11px] text-slate-400">Asistente rápido</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Reiniciar chat"
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                title="Cerrar"
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Mensajes */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                    msg.from === "user"
                      ? "rounded-br-sm bg-cyan-500 font-medium text-slate-950"
                      : "rounded-bl-sm border border-slate-800 bg-slate-900/90 text-slate-200"
                  }`}
                >
                  {msg.text}
                  {msg.link && (
                    <a
                      href={msg.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 flex items-center justify-center gap-1.5 rounded-lg bg-cyan-500 px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-cyan-400"
                    >
                      <Send className="h-3 w-3" />
                      {msg.link.label}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Botones rápidos */}
          <div className="border-t border-slate-800 bg-[#0a1024] p-3">
            <div className="flex flex-wrap gap-1.5">
              {QUICK_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleOption(opt.id, opt.label)}
                  className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-[11px] font-medium text-slate-200 transition hover:border-cyan-500/60 hover:text-cyan-300 cursor-pointer"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Botón flotante */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Cerrar asistente" : "Abrir asistente"}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25 transition hover:scale-105 hover:bg-cyan-400 cursor-pointer"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
