import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { AreaTransitionLoader } from "./components/AreaTransitionLoader";
import { CartDrawer } from "./components/CartDrawer";
import { Header } from "./components/Header";
import { HomeView } from "./components/HomeView";
import { PagePreloader } from "./components/PagePreloader";
import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { HOME_NAV_SECTIONS, type AreaId } from "./data/catalog";
import { useCart } from "./hooks/useCart";
import { useTheme } from "./hooks/useTheme";

const LlaverosAreaView = lazy(() =>
  import("./components/LlaverosAreaView").then((m) => ({
    default: m.LlaverosAreaView,
  }))
);
const ReceiptGenerator = lazy(() =>
  import("./components/ReceiptGenerator").then((m) => ({
    default: m.ReceiptGenerator,
  }))
);
const TarjetaQR = lazy(() =>
  import("./components/TarjetaQR").then((m) => ({
    default: m.TarjetaQR,
  }))
);
const TermsModal = lazy(() =>
  import("./components/TermsModal").then((m) => ({
    default: m.TermsModal,
  }))
);
const ToolsAreaView = lazy(() =>
  import("./components/ToolsAreaView").then((m) => ({
    default: m.ToolsAreaView,
  }))
);
const WebAreaView = lazy(() =>
  import("./components/WebAreaView").then((m) => ({
    default: m.WebAreaView,
  }))
);

function RouteFallback() {
  return (
    <div
      className="flex min-h-[45vh] items-center justify-center px-4 py-16 text-sm font-medium"
      style={{
        backgroundColor: "var(--bg-base)",
        color: "var(--text-secondary)",
      }}
    >
      Cargando vista...
    </div>
  );
}

const CURRENT_YEAR = new Date().getFullYear();

const AREA_LABELS: Record<AreaId, string> = {
  inicio: "Volviendo al inicio...",
  web: "Cargando Sitios Web...",
  herramientas: "Cargando Herramientas Pyme...",
  llaveros: "Cargando Llaveros NFC...",
};

export default function App() {
  const { theme, setTheme } = useTheme();
  const cart = useCart();

  const [activeArea, setActiveArea] = useState<AreaId>("inicio");
  const [transitionLabel, setTransitionLabel] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [showReceipt, setShowReceipt] = useState(
    window.location.hash === "#comprobante"
  );

  const transitionTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      setShowReceipt(window.location.hash === "#comprobante");
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const handleSelectArea = (area: AreaId) => {
    if (area === activeArea) return;
    if (transitionTimerRef.current) {
      window.clearTimeout(transitionTimerRef.current);
    }

    setTransitionLabel(AREA_LABELS[area]);
    transitionTimerRef.current = window.setTimeout(() => {
      setActiveArea(area);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      setTransitionLabel(null);
    }, 360);
  };

  const handleScrollToSection = (sectionId: string) => {
    if (activeArea !== "inicio") {
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }
      setTransitionLabel(AREA_LABELS.inicio);
      transitionTimerRef.current = window.setTimeout(() => {
        setActiveArea("inicio");
        setTransitionLabel(null);
        window.setTimeout(() => {
          document
            .getElementById(sectionId)
            ?.scrollIntoView({ behavior: "smooth" });
        }, 60);
      }, 360);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  // Rutas especiales existentes
  const path = window.location.pathname;
  if (path === "/mama") {
    return (
      <Suspense fallback={<RouteFallback />}>
        <TarjetaQR tipo="madre" />
      </Suspense>
    );
  }
  if (path === "/papa") {
    return (
      <Suspense fallback={<RouteFallback />}>
        <TarjetaQR tipo="padre" />
      </Suspense>
    );
  }
  if (showReceipt) {
    return (
      <Suspense fallback={<RouteFallback />}>
        <ReceiptGenerator />
      </Suspense>
    );
  }

  return (
    <div
      className="flex min-h-screen flex-col overflow-x-clip"
      style={{
        backgroundColor: "var(--bg-base)",
        color: "var(--text-primary)",
      }}
    >
      <PagePreloader />
      <ScrollProgressBar />

      <Header
        activeArea={activeArea}
        onGoHome={() => handleSelectArea("inicio")}
        onScrollToSection={handleScrollToSection}
        theme={theme}
        onChangeTheme={setTheme}
        cartCount={cart.totalQty}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1 overflow-x-clip">
        {activeArea === "inicio" && (
          <HomeView onSelectArea={(area) => handleSelectArea(area)} />
        )}
        {activeArea !== "inicio" && (
          <Suspense fallback={<RouteFallback />}>
            {activeArea === "web" && (
              <WebAreaView onAddToCart={(id) => cart.addItem(id, 1)} />
            )}
            {activeArea === "herramientas" && (
              <ToolsAreaView onAddToCart={(id) => cart.addItem(id, 1)} />
            )}
            {activeArea === "llaveros" && (
              <LlaverosAreaView
                onAddToCart={(id, qty) => cart.addItem(id, qty)}
              />
            )}
          </Suspense>
        )}
      </main>

      <footer
        className="border-t px-4 py-10 text-xs sm:px-6"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-subtle)",
          color: "var(--text-secondary)",
        }}
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="space-y-2">
            <p
              className="text-sm font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              JMR Tech · @jmrtech.cl
            </p>
            <p className="max-w-xs leading-relaxed">
              Sitios web rápidos para negocios y generador de cotizaciones para
              PyMEs en Chile.
            </p>
          </div>

          <div className="space-y-2">
            <p
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--text-primary)" }}
            >
              Soluciones
            </p>
            <div className="flex flex-col items-start gap-1.5">
              <button
                type="button"
                onClick={() => handleSelectArea("web")}
                className="cursor-pointer transition hover:opacity-75"
              >
                Sitios Web
              </button>
              <button
                type="button"
                onClick={() => handleSelectArea("herramientas")}
                className="cursor-pointer transition hover:opacity-75"
              >
                Generador de Cotizaciones
              </button>
              <button
                type="button"
                onClick={() => handleSelectArea("llaveros")}
                className="cursor-pointer transition hover:opacity-75"
              >
                Llaveros NFC Personalizados
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <p
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--text-primary)" }}
            >
              Navegación
            </p>
            <nav className="flex flex-col items-start gap-1.5">
              {HOME_NAV_SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleScrollToSection(sec.id)}
                  className="cursor-pointer transition hover:opacity-75"
                >
                  {sec.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div
          className="mx-auto mt-8 flex max-w-6xl flex-col items-center justify-between gap-2 border-t pt-5 text-[11px] sm:flex-row"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <span>© {CURRENT_YEAR} JMR Tech · Todos los derechos reservados</span>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setIsTermsOpen(true)}
              className="cursor-pointer underline underline-offset-2 transition hover:opacity-75"
            >
              Términos y condiciones
            </button>
            <span>Atención directa online para todo Chile</span>
          </div>
        </div>
      </footer>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onOpenTerms={() => setIsTermsOpen(true)}
        items={cart.items}
        totalAmount={cart.totalAmount}
        totalSavings={cart.totalSavings}
        onUpdateQty={cart.updateQty}
        onRemoveItem={cart.removeItem}
        onClearCart={cart.clearCart}
        buildOrderMessage={cart.buildOrderMessage}
      />

      {isTermsOpen && (
        <Suspense fallback={null}>
          <TermsModal
            isOpen={isTermsOpen}
            onClose={() => setIsTermsOpen(false)}
          />
        </Suspense>
      )}

      <AreaTransitionLoader
        visible={transitionLabel !== null}
        label={transitionLabel ?? undefined}
      />
    </div>
  );
}
