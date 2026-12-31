import { useState } from "react";
import { ArrowLeft, Menu, MessageCircle, ShoppingCart, X } from "lucide-react";
import {
  buildWhatsappLink,
  HOME_NAV_SECTIONS,
  type AreaId,
} from "../data/catalog";
import type { ThemeMode } from "../hooks/useTheme";

interface HeaderProps {
  activeArea: AreaId;
  onGoHome: () => void;
  onScrollToSection: (sectionId: string) => void;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const THEME_DOTS: { id: ThemeMode; label: string; swatch: string }[] = [
  { id: "claro", label: "Claro", swatch: "#ffffff" },
  { id: "azulado", label: "Azulado", swatch: "#0f172a" },
  { id: "hogar", label: "Hogar", swatch: "#e6dccf" },
];

export function Header({
  activeArea,
  onGoHome,
  onScrollToSection,
  theme,
  onChangeTheme,
  cartCount,
  onOpenCart,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const wspUrl = buildWhatsappLink(
    "Hola JMR Tech, me gustaría consultar por sus servicios."
  );

  const handleSectionClick = (sectionId: string) => {
    setMenuOpen(false);
    onScrollToSection(sectionId);
  };

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bg-base) 92%, transparent)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
        {/* Izquierda: Logo en Inicio, o ← Inicio dentro de las 3 áreas */}
        {activeArea === "inicio" ? (
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex min-w-0 items-center gap-2.5"
          >
            <img
              src="/Logo.jpg"
              alt="JMR Tech"
              className="h-8 w-8 shrink-0 rounded-full border object-cover"
              style={{ borderColor: "var(--border-subtle)" }}
            />
            <div className="min-w-0 leading-tight">
              <span
                className="block truncate text-sm font-bold tracking-tight sm:text-base"
                style={{ color: "var(--text-primary)" }}
              >
                JMR Tech
              </span>
              <span
                className="block truncate text-[11px] font-medium"
                style={{ color: "var(--accent)" }}
              >
                @jmrtech.cl
              </span>
            </div>
          </a>
        ) : (
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition hover:opacity-80 sm:text-sm"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Inicio</span>
          </button>
        )}

        {/* Centro: 3 enlaces limpios solo en Inicio */}
        {activeArea === "inicio" && (
          <nav
            className="hidden items-center gap-7 text-sm font-medium md:flex"
            aria-label="Navegación principal"
          >
            {HOME_NAV_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => handleSectionClick(sec.id)}
                className="cursor-pointer transition hover:opacity-70"
                style={{ color: "var(--text-secondary)" }}
              >
                {sec.label}
              </button>
            ))}
          </nav>
        )}

        {/* Derecha: Puntos de tema + Carrito + WhatsApp */}
        <div className="flex shrink-0 items-center gap-2">
          <div
            className="flex items-center gap-1 rounded-full border px-1.5 py-1"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
            role="group"
            aria-label="Selector de tema"
          >
            {THEME_DOTS.map((opt) => {
              const isActive = theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeTheme(opt.id)}
                  title={`Tema ${opt.label}`}
                  aria-label={`Tema ${opt.label}`}
                  aria-pressed={isActive}
                  className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border transition"
                  style={{
                    backgroundColor: opt.swatch,
                    borderColor: isActive ? "var(--accent)" : "var(--border-subtle)",
                    boxShadow: isActive ? "0 0 0 1.5px var(--accent)" : undefined,
                  }}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir carrito (${cartCount})`}
            className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition hover:opacity-80"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          >
            <ShoppingCart className="h-4 w-4" />
            {cartCount > 0 && (
              <span
                key={cartCount}
                className="animate-badge-pop absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-bold"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-contrast)",
                }}
              >
                {cartCount}
              </span>
            )}
          </button>

          <a
            href={wspUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-contrast)",
            }}
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>

          {activeArea === "inicio" && (
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Abrir menú"
              aria-expanded={menuOpen}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border md:hidden"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          )}
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {activeArea === "inicio" && menuOpen && (
        <nav
          className="border-t px-4 py-3 md:hidden"
          style={{
            backgroundColor: "var(--bg-base)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
            {HOME_NAV_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => handleSectionClick(sec.id)}
                className="cursor-pointer py-1 transition hover:opacity-70"
                style={{ color: "var(--text-primary)" }}
              >
                {sec.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
