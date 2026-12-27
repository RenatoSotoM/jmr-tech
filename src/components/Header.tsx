import { useState } from "react";
import { Menu, MessageCircle, Moon, Sun, X } from "lucide-react";
import { NAV_LINKS } from "../data/contact";

interface HeaderProps {
  whatsappUrl: string;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  hasPromo: boolean;
}

export function Header({
  whatsappUrl,
  theme,
  onToggleTheme,
  hasPromo,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = NAV_LINKS.map((link) =>
    link.href === "#planes"
      ? { ...link, label: hasPromo ? "Promociones" : "Planes" }
      : link
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#e2e8f0] bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-[#0b1120]/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-5">
        <a href="#inicio" className="flex min-w-0 items-center gap-2.5">
          <img
            src="/Logo.jpg"
            alt="JMR Tech"
            className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-slate-300 dark:ring-slate-700"
          />
          <div className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-bold tracking-tight text-[#0f172a] sm:text-base dark:text-white">
              JMR Tech
            </span>
            <span className="block truncate text-[11px] font-medium text-sky-600 dark:text-cyan-400">
              @jmrtech.cl
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-[#334155] md:flex dark:text-slate-300">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-sky-600 dark:hover:text-cyan-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
            }
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e2e8f0] bg-[#f1f5f9] text-[#0f172a] transition hover:border-sky-400 dark:border-slate-700 dark:bg-[#0f172a] dark:text-cyan-400 dark:hover:border-cyan-500/50"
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
            className="inline-flex items-center gap-1.5 rounded-full bg-sky-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-sky-700 sm:px-4 sm:text-sm dark:bg-cyan-500 dark:text-[#0b1120] dark:hover:bg-cyan-400"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Cotizar</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Abrir menú"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#e2e8f0] text-[#0f172a] md:hidden dark:border-slate-700 dark:text-slate-200"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-[#e2e8f0] bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-[#0b1120]">
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-[#334155] dark:text-slate-300">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 transition hover:text-sky-600 dark:hover:text-cyan-400"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
