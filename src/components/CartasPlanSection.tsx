import { useEffect, useState } from "react";
import {
  Camera,
  Check,
  Heart,
  Image as ImageIcon,
  MessageCircle,
  Pause,
  Play,
  QrCode,
  Sparkles,
  Star,
  Volume2,
  X,
} from "lucide-react";
import { buildWhatsappUrl } from "../data/contact";

type CartaOptionId = "qr" | "nfc";

interface CartaOption {
  id: CartaOptionId;
  name: string;
  price: string;
  badge?: string;
  items: string[];
}

const CARTA_OPTIONS: CartaOption[] = [
  {
    id: "qr",
    name: "Solo QR (Digital)",
    price: "$8.000 CLP",
    items: [
      "Link único privado + código QR en alta calidad",
      "Foto Polaroid, audio de voz y galería de 3 momentos con zoom",
    ],
  },
  {
    id: "nfc",
    name: "Paquete Completo (QR + NFC)",
    price: "$15.990 CLP",
    badge: "Más elegido",
    items: [
      "Todo lo del plan Solo QR",
      "Llavero NFC con foto del familiar al centro y terminación plastificada",
      "Al acercar el celular (o escanear el QR), abre la misma carta interactiva",
    ],
  },
];

type DemoThemeId = "madre" | "padre" | "aniversario" | "especial";

interface DemoThemeConfig {
  id: DemoThemeId;
  label: string;
  headerTitle: string;
  polaroidCaption: string;
  message: string;
  accentHex: string;
  decorHex: string;
  cardBg: string;
  borderHex: string;
  textPrimary: string;
  textSecondary: string;
  decorKind: "hearts" | "stars" | "intenseHearts" | "sparkles";
}

const DEMO_THEMES: Record<DemoThemeId, DemoThemeConfig> = {
  madre: {
    id: "madre",
    label: "Día de la Madre",
    headerTitle: "♥ Feliz Día de la Madre ♥",
    polaroidCaption: "“Hola mamá, soy yo a los 6 años ♥”",
    message:
      "Gracias por estar siempre incluso cuando no sabía explicar qué me pasaba. Hoy valoro cada detalle.",
    accentHex: "#e11d48",
    decorHex: "#fb7185",
    cardBg: "linear-gradient(160deg, #fff0f2 0%, #ffe0e6 100%)",
    borderHex: "#fecdd3",
    textPrimary: "#9e1b32",
    textSecondary: "#881337",
    decorKind: "hearts",
  },
  padre: {
    id: "padre",
    label: "Día del Padre",
    headerTitle: "★ Feliz Día del Padre ★",
    polaroidCaption: "“Gracias por enseñarme tanto”",
    message:
      "Por cada consejo, tu paciencia y tu ejemplo silencioso. Hoy entiendo todo tu esfuerzo.",
    accentHex: "#3b82f6",
    decorHex: "#60a5fa",
    cardBg: "linear-gradient(160deg, #f0f4f8 0%, #dce8f5 100%)",
    borderHex: "#bfdbfe",
    textPrimary: "#1e3a5f",
    textSecondary: "#334e68",
    decorKind: "stars",
  },
  aniversario: {
    id: "aniversario",
    label: "Aniversario",
    headerTitle: "♥ Feliz Aniversario ♥",
    polaroidCaption: "“Nuestro primer viaje juntos ♥”",
    message:
      "Cada momento contigo se vuelve mi recuerdo favorito. Gracias por elegirnos todos los días.",
    accentHex: "#dc2626",
    decorHex: "#ef4444",
    cardBg: "linear-gradient(160deg, #fef2f2 0%, #fee2e2 100%)",
    borderHex: "#fca5a5",
    textPrimary: "#7f1d1d",
    textSecondary: "#991b1b",
    decorKind: "intenseHearts",
  },
  especial: {
    id: "especial",
    label: "Persona especial",
    headerTitle: "Para alguien muy especial ♥",
    polaroidCaption: "“Un recuerdo que siempre quiero guardar”",
    message:
      "Gracias por tu compañía, tu cariño y por estar presente en los momentos que más importan.",
    accentHex: "#a855f7",
    decorHex: "#c084fc",
    cardBg: "linear-gradient(160deg, #faf5ff 0%, #f3e8ff 100%)",
    borderHex: "#e9d5ff",
    textPrimary: "#6d28d9",
    textSecondary: "#5b21b6",
    decorKind: "sparkles",
  },
};

const WAVEFORM_BARS = [
  12, 22, 16, 28, 20, 12, 26, 30, 18, 14, 28, 24, 12, 20, 26, 16, 22, 28, 18, 14,
];

const DEMO_DURATION = 35;

export function CartasPlanSection() {
  const [selectedOption, setSelectedOption] = useState<CartaOptionId>("nfc");
  const [selectedTheme, setSelectedTheme] = useState<DemoThemeId>("madre");
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [demoSeconds, setDemoSeconds] = useState(0);
  const [previewMoment, setPreviewMoment] = useState<{
    title: string;
    subtitle: string;
  } | null>(null);
  const [showQrHint, setShowQrHint] = useState(false);

  const activeTheme = DEMO_THEMES[selectedTheme];
  const activeOption =
    CARTA_OPTIONS.find((opt) => opt.id === selectedOption) ?? CARTA_OPTIONS[1];

  useEffect(() => {
    if (!isPlayingDemo) return;
    const timer = window.setInterval(() => {
      setDemoSeconds((prev) => {
        if (prev + 1 >= DEMO_DURATION) {
          setIsPlayingDemo(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlayingDemo]);

  const handleToggleAudioDemo = () => {
    if (isPlayingDemo) {
      setIsPlayingDemo(false);
      return;
    }
    if (demoSeconds >= DEMO_DURATION) {
      setDemoSeconds(0);
    }
    setIsPlayingDemo(true);
  };

  const formattedTime = `0:${String(demoSeconds).padStart(2, "0")} / 0:${DEMO_DURATION}`;
  const progressRatio = demoSeconds / DEMO_DURATION;

  return (
    <section
      id="cartas-qr"
      className="border-t border-[#c5d4e6] px-4 py-12 sm:px-5 sm:py-16 dark:border-[#2a4361]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-3xl border border-[#c5d4e6] bg-[#f4f7fb] shadow-sm dark:border-[#2a4361] dark:bg-[#17283d]">
          <div className="grid grid-cols-1 items-center gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
            {/* Columna izquierda: Información y opciones de precio */}
            <div className="space-y-5 lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-100 px-3 py-1 text-xs font-bold text-blue-700 dark:border-sky-400/30 dark:bg-sky-400/15 dark:text-[#00c8ff]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Plan 05 · Edición Especial
                </span>
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0f2238] sm:text-3xl dark:text-[#e8eef5]">
                  Cartas de Cariño Interactivas (QR)
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#3b5573] dark:text-[#b8cbe0]">
                  Una mini página web privada con enlace único y código QR que puedes
                  imprimir en una tarjeta física o enviar por mensaje para regalar
                  recuerdos con voz y fotos.
                </p>
              </div>

              <div className="space-y-2.5">
                {CARTA_OPTIONS.map((option) => {
                  const isSelected = selectedOption === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedOption(option.id)}
                      className={`w-full cursor-pointer rounded-2xl border p-3.5 text-left transition ${
                        isSelected
                          ? "border-blue-700 bg-[#e8eef5] ring-1 ring-blue-700/30 dark:border-[#00c8ff] dark:bg-[#101c2b] dark:ring-[#00c8ff]/30"
                          : "border-[#c5d4e6] bg-white/70 hover:bg-[#e8eef5]/70 dark:border-[#2a4361] dark:bg-[#101c2b]/50 dark:hover:bg-[#101c2b]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-[#0f2238] dark:text-[#e8eef5]">
                            {option.name}
                          </span>
                          {option.badge && (
                            <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-blue-700 dark:bg-sky-400/15 dark:text-[#00c8ff]">
                              {option.badge}
                            </span>
                          )}
                        </div>
                        <span className="text-sm font-extrabold text-blue-700 dark:text-[#00c8ff]">
                          {option.price}
                        </span>
                      </div>

                      <ul className="mt-2 space-y-1">
                        {option.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs text-[#3b5573] dark:text-[#b8cbe0]"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-700 dark:text-[#00c8ff]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={buildWhatsappUrl(
                    `Hola, quiero cotizar una Carta QR (${activeOption.name} ${activeOption.price}) - Plantilla: ${activeTheme.label}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-[#f8fafc] transition hover:bg-sky-600 dark:bg-[#00c8ff] dark:text-[#0f172a] dark:hover:bg-sky-300"
                >
                  <MessageCircle className="h-4 w-4" />
                  Cotizar por WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleToggleAudioDemo}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#c5d4e6] bg-[#e8eef5] px-4 py-3 text-sm font-semibold text-[#0f2238] transition hover:bg-[#dde6f0] dark:border-[#2a4361] dark:bg-[#101c2b] dark:text-[#e8eef5] dark:hover:bg-[#1e334d]"
                >
                  {isPlayingDemo ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                  {isPlayingDemo ? "Pausar demo" : "Probar demo"}
                </button>
              </div>
            </div>

            {/* Columna derecha: Demo interactiva 16:9 */}
            <div className="lg:col-span-7">
              {/* Selector rápido de 4 temáticas */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#3b5573] dark:text-[#b8cbe0]">
                  Plantilla en vivo:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(DEMO_THEMES) as DemoThemeId[]).map((key) => {
                    const item = DEMO_THEMES[key];
                    const active = selectedTheme === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSelectedTheme(key)}
                        className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-200 ${
                          active
                            ? "bg-blue-700 text-white dark:bg-[#00c8ff] dark:text-[#0f172a]"
                            : "border border-[#c5d4e6] bg-[#e8eef5] text-[#3b5573] hover:text-[#0f2238] dark:border-[#2a4361] dark:bg-[#101c2b] dark:text-[#b8cbe0] dark:hover:text-white"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Marco 16:9 de navegador / demo */}
              <div className="relative overflow-hidden rounded-2xl border border-[#c5d4e6] bg-[#e8eef5] shadow-lg lg:aspect-video dark:border-[#2a4361] dark:bg-[#101c2b]">
                {/* Barra superior estilo navegador */}
                <div className="flex items-center justify-between border-b border-[#c5d4e6] bg-[#dde6f0] px-3.5 py-2 dark:border-[#2a4361] dark:bg-[#0c1622]">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="rounded-md bg-white/80 px-3 py-0.5 font-mono text-[10px] text-[#3b5573] dark:bg-[#17283d] dark:text-[#b8cbe0]">
                    jmr-tech.vercel.app/{selectedTheme}
                  </span>
                  <span className="text-[10px] font-semibold text-blue-700 dark:text-[#00c8ff]">
                    Demo 16:9
                  </span>
                </div>

                {/* Interior de la carta interactiva */}
                <div
                  className="relative flex h-full flex-col justify-center overflow-y-auto p-4 transition-colors duration-300 sm:p-6"
                  style={{
                    background: activeTheme.cardBg,
                    color: activeTheme.textPrimary,
                  }}
                >
                  {/* Decoración flotante según plantilla */}
                  {activeTheme.decorKind === "stars" ? (
                    <>
                      <Star
                        className="animate-heart-float pointer-events-none absolute top-4 left-5 h-4 w-4 fill-current opacity-50 transition-colors duration-300"
                        style={{ color: activeTheme.decorHex }}
                      />
                      <Heart
                        className="animate-heart-float pointer-events-none absolute top-6 right-6 h-4 w-4 fill-current opacity-40 transition-colors duration-300"
                        style={{
                          color: activeTheme.decorHex,
                          animationDelay: "1s",
                        }}
                      />
                    </>
                  ) : activeTheme.decorKind === "sparkles" ? (
                    <>
                      <Sparkles
                        className="animate-heart-float pointer-events-none absolute top-4 left-5 h-4 w-4 opacity-65 transition-colors duration-300"
                        style={{ color: activeTheme.decorHex }}
                      />
                      <Heart
                        className="animate-heart-float pointer-events-none absolute top-6 right-6 h-4 w-4 fill-current opacity-55 transition-colors duration-300"
                        style={{
                          color: activeTheme.decorHex,
                          animationDelay: "0.9s",
                        }}
                      />
                      <Sparkles
                        className="animate-heart-float pointer-events-none absolute right-8 bottom-4 h-3.5 w-3.5 opacity-55 transition-colors duration-300"
                        style={{
                          color: activeTheme.decorHex,
                          animationDelay: "1.6s",
                        }}
                      />
                    </>
                  ) : (
                    <>
                      <Heart
                        className={`animate-heart-float pointer-events-none absolute top-4 left-5 h-4 w-4 fill-current transition-colors duration-300 ${
                          activeTheme.decorKind === "intenseHearts"
                            ? "opacity-75"
                            : "opacity-50"
                        }`}
                        style={{ color: activeTheme.decorHex }}
                      />
                      <Heart
                        className={`animate-heart-float pointer-events-none absolute top-6 right-6 h-5 w-5 fill-current transition-colors duration-300 ${
                          activeTheme.decorKind === "intenseHearts"
                            ? "opacity-70"
                            : "opacity-45"
                        }`}
                        style={{
                          color: activeTheme.decorHex,
                          animationDelay: "1.1s",
                        }}
                      />
                    </>
                  )}

                  <div className="mx-auto grid w-full max-w-2xl grid-cols-1 items-center gap-5 sm:grid-cols-12">
                    {/* Polaroid ilustrada */}
                    <div className="sm:col-span-5">
                      <div
                        className="-rotate-2 rounded-2xl border-2 bg-white p-2.5 pb-3.5 shadow-md transition-all duration-300 hover:rotate-0"
                        style={{ borderColor: activeTheme.borderHex }}
                      >
                        <div
                          className="flex aspect-[4/3] flex-col items-center justify-center rounded-xl border border-dashed p-3 text-center transition-colors duration-300"
                          style={{
                            borderColor: activeTheme.borderHex,
                            backgroundColor: "rgba(255,255,255,0.7)",
                          }}
                        >
                          <Camera
                            className="mb-1.5 h-7 w-7 opacity-80 transition-colors duration-300"
                            style={{ color: activeTheme.accentHex }}
                          />
                          <span className="text-[11px] font-semibold text-slate-700">
                            Tu foto especial aquí
                          </span>
                          <span className="mt-0.5 text-[10px] text-slate-400">
                            Boceto Polaroid
                          </span>
                        </div>
                        <p
                          className="mt-2.5 text-center font-serif text-xs italic transition-colors duration-300"
                          style={{ color: activeTheme.textPrimary }}
                        >
                          {activeTheme.polaroidCaption}
                        </p>
                      </div>
                    </div>

                    {/* Contenido derecho de la carta */}
                    <div className="space-y-3 sm:col-span-7">
                      <div className="text-center sm:text-left">
                        <h3
                          className="font-serif text-lg font-bold transition-colors duration-300 sm:text-xl"
                          style={{ color: activeTheme.textPrimary }}
                        >
                          {activeTheme.headerTitle}
                        </h3>
                        <p
                          className="mt-1 font-serif text-xs leading-relaxed italic transition-colors duration-300"
                          style={{ color: activeTheme.textSecondary }}
                        >
                          “{activeTheme.message}”
                        </p>
                      </div>

                      {/* Barra de audio simulada */}
                      <div
                        className="flex items-center gap-2.5 rounded-full px-3 py-2 text-white shadow-sm transition-colors duration-300"
                        style={{ backgroundColor: activeTheme.accentHex }}
                      >
                        <button
                          type="button"
                          onClick={handleToggleAudioDemo}
                          aria-label={
                            isPlayingDemo ? "Pausar audio demo" : "Reproducir demo"
                          }
                          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/25 transition hover:bg-white/35"
                        >
                          {isPlayingDemo ? (
                            <Pause className="h-3.5 w-3.5 fill-white" />
                          ) : (
                            <Play className="ml-0.5 h-3.5 w-3.5 fill-white" />
                          )}
                        </button>

                        <div className="flex flex-1 items-center justify-between gap-[2px]">
                          {WAVEFORM_BARS.map((height, idx) => {
                            const filled =
                              idx / WAVEFORM_BARS.length <= progressRatio;
                            return (
                              <span
                                key={idx}
                                className={`w-[2.5px] rounded-full transition-all duration-200 ${
                                  filled ? "bg-white" : "bg-white/45"
                                } ${isPlayingDemo ? "animate-pulse" : ""}`}
                                style={{
                                  height: `${Math.round(height * 0.65)}px`,
                                }}
                              />
                            );
                          })}
                        </div>

                        <span className="shrink-0 font-mono text-[10px] font-medium">
                          {formattedTime}
                        </span>
                        <Volume2 className="h-3.5 w-3.5 shrink-0 opacity-85" />
                      </div>

                      {/* Mini galería de 3 momentos */}
                      <div>
                        <p
                          className="mb-1.5 text-[11px] font-bold transition-colors duration-300"
                          style={{ color: activeTheme.textPrimary }}
                        >
                          Nuestros momentos inolvidables
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          {["Momento 1", "Momento 2", "Momento 3"].map((label) => (
                            <button
                              key={label}
                              type="button"
                              onClick={() =>
                                setPreviewMoment({
                                  title: label,
                                  subtitle: activeTheme.label,
                                })
                              }
                              className="group flex aspect-square cursor-pointer flex-col items-center justify-center rounded-xl border bg-white/90 p-1.5 text-center shadow-xs transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
                              style={{ borderColor: activeTheme.borderHex }}
                            >
                              <ImageIcon
                                className="mb-1 h-4 w-4 opacity-75 transition-all duration-300 group-hover:scale-110"
                                style={{ color: activeTheme.accentHex }}
                              />
                              <span
                                className="text-[10px] font-semibold transition-colors duration-300"
                                style={{ color: activeTheme.textPrimary }}
                              >
                                {label}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Botón Compartir por QR o enlace (demo) */}
                      <div className="pt-0.5">
                        <button
                          type="button"
                          onClick={() => setShowQrHint((prev) => !prev)}
                          className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold text-white shadow-xs transition-colors duration-300 hover:opacity-95"
                          style={{ backgroundColor: activeTheme.accentHex }}
                        >
                          <QrCode className="h-3.5 w-3.5" />
                          Compartir por QR o enlace
                        </button>
                        {showQrHint && (
                          <p
                            className="mt-1.5 text-center text-[10px] font-medium transition-colors duration-300"
                            style={{ color: activeTheme.textSecondary }}
                          >
                            Cada carta incluye su enlace privado + código QR descargable
                            para imprimir.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de vista previa al hacer clic en una miniatura de Momento */}
      {previewMoment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={previewMoment.title}
          onClick={() => setPreviewMoment(null)}
        >
          <div
            className="relative w-full max-w-sm rounded-2xl border border-[#c5d4e6] bg-[#f4f7fb] p-5 text-center shadow-2xl dark:border-[#2a4361] dark:bg-[#17283d]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewMoment(null)}
              aria-label="Cerrar vista previa"
              className="absolute top-3 right-3 cursor-pointer rounded-lg p-1 text-[#3b5573] hover:bg-[#e8eef5] dark:text-[#b8cbe0] dark:hover:bg-[#101c2b]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto mb-3 flex aspect-[4/3] w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#c5d4e6] bg-[#e8eef5] dark:border-[#2a4361] dark:bg-[#101c2b]">
              <Heart
                className="mb-2 h-8 w-8 fill-current opacity-80"
                style={{ color: activeTheme.accentHex }}
              />
              <p className="text-sm font-bold text-[#0f2238] dark:text-[#e8eef5]">
                {previewMoment.title}
              </p>
              <p className="mt-1 text-xs text-[#3b5573] dark:text-[#b8cbe0]">
                Aquí se abre en grande la foto del recuerdo ({previewMoment.subtitle}).
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
