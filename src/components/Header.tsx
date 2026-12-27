import { useState } from "react";
import { HelpCircle, Menu, MessageCircle, Moon, Sun, X } from "lucide-react";

interface HeaderProps {
  whatsappUrl: string;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  hasPromo: boolean;
  onOpenFaq: () => void;
}

export function Header({
  whatsappUrl,
  theme,
  onToggleTheme,
  hasPromo,
  onOpenFaq,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const mainLinks = [
    { label: hasPromo ? "Promociones" : "Planes", href: "#planes" },
    { label: "Simulador", href: "#simulador" },
    { label: "Condiciones", href: "#condiciones" },
    { label: "Nosotros", href: "#nosotros" },
  ];

  const handleFaqClick = () => {
    setMenuOpen(false);
    onOpenFaq();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#c5d4e6] bg-[#dde6f0]/95 backdrop-blur-sm dark:border-[#2a4361] dark:bg-[#101c2b]/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-5">
        <a href="#inicio" className="flex min-w-0 items-center gap-2.5">
          <img
            src="/Logo.jpg"
            alt="JMR Tech"
            className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-[#c5d4e6] dark:ring-[#2a4361]"
          />
          <div className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-bold tracking-tight text-[#0f2238] sm:text-base dark:text-[#e8eef5]">
              JMR Tech
            </span>
            <span className="block truncate text-[11px] font-medium text-blue-700 dark:text-sky-400">
              @jmrtech.cl
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-[#3b5573] md:flex dark:text-[#b8cbe0]">
          {mainLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-blue-700 dark:hover:text-sky-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="relative flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
            }
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#c5d4e6] bg-[#f4f7fb] text-[#0f2238] transition hover:border-sky-600 dark:border-[#2a4361] dark:bg-[#17283d] dark:text-sky-400 dark:hover:border-sky-400"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-blue-700 px-3.5 py-2 text-xs font-bold text-[#f8fafc] transition hover:bg-sky-600 sm:px-4 sm:text-sm dark:bg-sky-400 dark:text-[#0f172a] dark:hover:bg-blue-400"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Cotizar</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#c5d4e6] bg-[#f4f7fb] text-[#0f2238] transition hover:bg-[#e8eef5] dark:border-[#2a4361] dark:bg-[#17283d] dark:text-[#e8eef5] dark:hover:bg-[#1e334d]"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          {/* Menú desplegable tipo sándwich (incluye FAQ) */}
          {menuOpen && (
            <div className="absolute top-12 right-0 w-56 rounded-xl border border-[#c5d4e6] bg-[#f4f7fb] p-2 shadow-lg dark:border-[#2a4361] dark:bg-[#17283d]">
              <div className="flex flex-col gap-1 text-sm font-medium text-[#0f2238] md:hidden dark:text-[#e8eef5]">
                {mainLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg px-3 py-2 transition hover:bg-[#e8eef5] dark:hover:bg-[#101c2b]"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="my-1 border-t border-[#c5d4e6] dark:border-[#2a4361]" />
              </div>

              <button
                type="button"
                onClick={handleFaqClick}
                className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold text-blue-700 transition hover:bg-[#e8eef5] dark:text-sky-400 dark:hover:bg-[#101c2b]"
              >
                <HelpCircle className="h-4 w-4 shrink-0" />
                <span>Preguntas frecuentes (FAQ)</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
