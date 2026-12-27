import { Check, MessageCircle, Smartphone, Sparkles, Zap } from "lucide-react";

interface HeroProps {
  whatsappUrl: string;
}

const HERO_HIGHLIGHTS = [
  { icon: Smartphone, title: "100% adaptable", text: "Se ve rápido y limpio en celular y PC." },
  { icon: Zap, title: "Sin mensualidades", text: "Pagas una vez por tu catálogo publicado." },
  { icon: Check, title: "Dominio a tu nombre", text: "Si eliges .cl, queda registrado para ti." },
];

export function Hero({ whatsappUrl }: HeroProps) {
  return (
    <section id="inicio" className="relative overflow-hidden px-5 py-20 md:py-28">
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: "var(--accent)" }}
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <div
          className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium"
          style={{
            borderColor: "var(--border-accent)",
            backgroundColor: "var(--card-bg)",
            color: "var(--accent)",
          }}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Desarrollo web para pymes en Chile</span>
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
          Páginas web y sistemas a medida para tu{" "}
          <span style={{ color: "var(--accent)" }}>negocio</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base text-slate-300 sm:text-lg">
          Desde catálogos con carrito directo a WhatsApp hasta plataformas con inicio de
          sesión y panel de administración. Sin comisiones por venta y listo para celular y PC.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition hover:opacity-90 sm:w-auto"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--btn-text)",
              boxShadow: "var(--glow)",
            }}
          >
            <MessageCircle className="h-4 w-4" />
            Hablar por WhatsApp
          </a>
          <a
            href="#portafolio"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800 sm:w-auto"
          >
            Ver casos de éxito
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
          {HERO_HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border p-4"
              style={{
                borderColor: "var(--border-accent)",
                backgroundColor: "var(--card-bg)",
              }}
            >
              <item.icon className="mb-2 h-5 w-5" style={{ color: "var(--accent)" }} />
              <h3 className="text-sm font-semibold text-white">{item.title}</h3>
              <p className="mt-1 text-xs text-slate-400">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
