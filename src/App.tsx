import { useEffect, useState } from "react";
import { About } from "./components/About";
import { EmprendeSimulator } from "./components/EmprendeSimulator";
import { FakeWhatsAppModal } from "./components/FakeWhatsAppModal";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { NoticeAndTerms } from "./components/NoticeAndTerms";
import { PlanModal } from "./components/PlanModal";
import { Plans } from "./components/Plans";
import { ReceiptGenerator } from "./components/ReceiptGenerator";
import { SeasonBanner } from "./components/SeasonBanner";
import { getActiveSeason } from "./config/temporadas";
import { buildWhatsappUrl } from "./data/contact";
import type { Plan } from "./data/plans";

type Theme = "dark" | "light";

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  return localStorage.getItem("jmr-theme") === "light" ? "light" : "dark";
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [fakeWspMessage, setFakeWspMessage] = useState<string | null>(null);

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

  if (showReceipt) {
    return <ReceiptGenerator />;
  }

  const whatsappUrl = buildWhatsappUrl();

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f1f5f9] text-[#0f172a] transition-colors duration-200 dark:bg-[#0b1120] dark:text-slate-100">
      <Header
        whatsappUrl={whatsappUrl}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        hasPromo={hasPromo}
      />

      <SeasonBanner season={activeSeason} />

      <main className="overflow-x-clip">
        <Hero />
        <Plans
          season={activeSeason}
          theme={theme}
          onSelectPlan={setSelectedPlan}
        />
        <EmprendeSimulator onSimulateWhatsapp={setFakeWspMessage} />
        <NoticeAndTerms />
        <About whatsappUrl={whatsappUrl} />
        <Faq />
      </main>

      <Footer hasPromo={hasPromo} />

      <PlanModal
        plan={selectedPlan}
        season={activeSeason}
        theme={theme}
        onClose={() => setSelectedPlan(null)}
        onPreviewFakeWsp={(msg) => {
          setSelectedPlan(null);
          setFakeWspMessage(msg);
        }}
      />

      <FakeWhatsAppModal
        isOpen={fakeWspMessage !== null}
        onClose={() => setFakeWspMessage(null)}
        orderMessage={fakeWspMessage ?? ""}
      />
    </div>
  );
}
