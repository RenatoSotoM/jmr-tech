import { useEffect, useState } from "react";
import { About } from "./components/About";
import { ChatWidget } from "./components/ChatWidget";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { NoticeAndTerms } from "./components/NoticeAndTerms";
import { Plans } from "./components/Plans";
import { Portfolio } from "./components/Portfolio";
import { Process } from "./components/Process";
import { ReceiptGenerator } from "./components/ReceiptGenerator";
import { SeasonBanner } from "./components/SeasonBanner";
import {
  aplicarTemaGlobal,
  obtenerTemporadaActiva,
} from "./config/temporadas";
import { buildWhatsappUrl, CONTACT } from "./data/contact";

export default function App() {
  const temporada = obtenerTemporadaActiva();

  useEffect(() => {
    aplicarTemaGlobal(temporada);
  }, [temporada]);

  const [showReceipt, setShowReceipt] = useState(
    window.location.hash === "#comprobante"
  );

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

  return (
    <div
      className="min-h-screen text-slate-100"
      style={{ background: "var(--bg-gradient)" }}
    >
      <Header whatsappUrl={whatsappUrl} />

      <main>
        <SeasonBanner temporada={temporada} />
        <Hero whatsappUrl={whatsappUrl} />
        <Portfolio whatsappUrl={whatsappUrl} />
        <Plans temporada={temporada} />
        <NoticeAndTerms />
        <Process />
        <Faq />
        <About whatsappUrl={whatsappUrl} />
      </main>

      <Footer />

      <ChatWidget
        whatsappNumber={CONTACT.whatsappNumber}
        mycUrl="https://myc-limpieza.vercel.app/"
      />
    </div>
  );
}
