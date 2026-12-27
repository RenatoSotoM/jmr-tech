import { MessageCircle } from "lucide-react";

interface HeaderProps {
  whatsappUrl: string;
}

export function Header({ whatsappUrl }: HeaderProps) {
  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bg-base) 85%, transparent)",
        borderColor: "var(--border-accent)",
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <a href="#inicio" className="flex items-center gap-3">
          <img
            src="/Logo.jpg"
            alt="JMR Tech"
            className="h-10 w-10 rounded-full object-cover ring-1 ring-slate-700/80"
          />
          <span className="text-lg font-bold tracking-tight text-white">
            JMR <span className="font-normal" style={{ color: "var(--accent)" }}>Tech</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
          <a href="#portafolio" className="transition hover:text-white">
            Casos de éxito
          </a>
          <a href="#precios" className="transition hover:text-white">
            Precios
          </a>
          <a href="#proceso" className="transition hover:text-white">
            Proceso
          </a>
          <a href="#faq" className="transition hover:text-white">
            FAQ
          </a>
          <a href="#nosotros" className="transition hover:text-white">
            Sobre nosotros
          </a>
          <a href="#contacto" className="transition hover:text-white">
            Contacto
          </a>
        </nav>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition hover:opacity-90"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--btn-text)",
            boxShadow: "var(--glow)",
          }}
        >
          <MessageCircle className="h-4 w-4" />
          <span>Cotizar</span>
        </a>
      </div>
    </header>
  );
}
