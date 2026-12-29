import { useEffect, useState } from "react";
import { About } from "./components/About";
import { CartasPlanSection } from "./components/CartasPlanSection";
import { EmprendeSimulator } from "./components/EmprendeSimulator";
import { FakeWhatsAppModal } from "./components/FakeWhatsAppModal";
import { FaqDrawer } from "./components/FaqDrawer";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { LocationMap } from "./components/LocationMap";
import { NoticeAndTerms } from "./components/NoticeAndTerms";
import { PlanModal } from "./components/PlanModal";
import { Plans } from "./components/Plans";
import { ReceiptGenerator } from "./components/ReceiptGenerator";
import { Reviews } from "./components/Reviews";
import { SeasonBanner } from "./components/SeasonBanner";
import { getActiveSeason } from "./config/temporadas";
import { buildWhatsappUrl } from "./data/contact";
import type { Plan } from "./data/plans";

import { TarjetaQR } from "./components/TarjetaQR";

type Theme = "dark" | "light";

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";
  return localStorage.getItem("jmr-theme") === "dark" ? "dark" : "light";
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [fakeWspPreview, setFakeWspPreview] = useState<{
    message: string;
    replyMessage?: string;
  } | null>(null);
  const [faqOpen, setFaqOpen] = useState(false);

  const [showReceipt, setShowReceipt] = useState(
    window.location.hash === "#comprobante"
  );

  const activeSeason = getActiveSeason();
  const hasPromo = activeSeason !== null;

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("jmr-theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleHashChange = () => {
      setShowReceipt(window.location.hash === "#comprobante");
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const path = window.location.pathname;
  if (path === "/mama") {
    return <TarjetaQR tipo="madre" />;
  }
  if (path === "/papa") {
    return <TarjetaQR tipo="padre" />;
  }

  if (showReceipt) {
    return <ReceiptGenerator />;
  }

  const whatsappUrl = buildWhatsappUrl();

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#e8eef5] text-[#0f2238] transition-colors duration-200 dark:bg-[#101c2b] dark:text-[#e8eef5]">
      <Header
        whatsappUrl={whatsappUrl}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        hasPromo={hasPromo}
        onOpenFaq={() => setFaqOpen(true)}
      />

      <SeasonBanner season={activeSeason} />

      <main className="overflow-x-clip">
        <Hero />
        <Plans
          season={activeSeason}
          theme={theme}
          onSelectPlan={setSelectedPlan}
        />
        <CartasPlanSection />
        <EmprendeSimulator
          onSimulateWhatsapp={(message) => setFakeWspPreview({ message })}
        />
        <Reviews />
        <NoticeAndTerms />

        <section
          id="nosotros"
          className="border-t border-[#c5d4e6] px-4 py-12 sm:px-5 sm:py-16 dark:border-[#2a4361]"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2">
            <About whatsappUrl={whatsappUrl} />
            <LocationMap />
          </div>
        </section>
      </main>

      <Footer hasPromo={hasPromo} onOpenFaq={() => setFaqOpen(true)} />

      <FaqDrawer isOpen={faqOpen} onClose={() => setFaqOpen(false)} />

      <PlanModal
        plan={selectedPlan}
        season={activeSeason}
        theme={theme}
        onClose={() => setSelectedPlan(null)}
        onPreviewFakeWsp={(message, replyMessage) => {
          setSelectedPlan(null);
          setFakeWspPreview({ message, replyMessage });
        }}
      />

      <FakeWhatsAppModal
        isOpen={fakeWspPreview !== null}
        onClose={() => setFakeWspPreview(null)}
        orderMessage={fakeWspPreview?.message ?? ""}
        replyMessage={fakeWspPreview?.replyMessage}
      />
    </div>
  );
}
