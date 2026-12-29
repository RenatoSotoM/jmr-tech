import React, { useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  Check,
  Copy,
  Pause,
  Play,
  QrCode,
  Share2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

type TipoCampana = "off" | "madre" | "padre";

// Cambia a "madre" o "padre" para activarla al público:
const CAMPANA_ACTIVA = "off" as TipoCampana;
const CLAVE_PREVIEW = "jmr";

const WAVEFORM_BARS = [
  14, 24, 18, 30, 22, 12, 28, 34, 20, 16, 32, 26, 14, 22, 30, 18, 26, 34, 20,
  14, 28, 22, 16, 24, 18, 12, 20, 14,
];

const CONTENIDO = {
  madre: {
    encabezado: "Feliz Día de la Madre",
    tituloFoto: "Hola mamá, soy yo a los 6 años ♥",
    mensaje:
      "Gracias por curarme las rodillas, por hacerme el desayuno apurado y por estar incluso cuando yo no sabía ni explicar qué me pasaba. Hoy que crecí entiendo mucho más todo lo que hiciste. ¡Feliz Día de la Mamá!",
    fotoPrincipal: "/tarjeta/infancia-demo.jpg",
    videoInfancia: "/tarjeta/video_infancia.mp4",
    momentos: [
      "/tarjeta/infancia-demo.jpg",
      "/tarjeta/infancia-demo2.jpg",
      "/tarjeta/infancia-demo3.jpg",
    ],
    audioUrl: "/tarjeta/audio-mama-demo.mp3",
    acento: "#c96a63",
    textoPrincipal: "#4a2c2a",
    textoSecundario: "#7c524f",
    fondoPagina:
      "radial-gradient(circle at top, #fde8e8 0%, #f9e4df 55%, #f5dcd6 100%)",
  },
  padre: {
    encabezado: "Feliz Día del Padre",
    tituloFoto: "Hola papá, soy yo a los 6 años ♥",
    mensaje:
      "Gracias por enseñarme a no rendirme, por cada consejo y por estar siempre ahí cuando más lo necesitaba. Hoy que crecí valoro aún más todo tu esfuerzo. ¡Feliz Día del Papá!",
    fotoPrincipal: "/tarjeta/infancia-demo.jpg",
    videoInfancia: "/tarjeta/video_infancia.mp4",
    momentos: [
      "/tarjeta/infancia-demo.jpg",
      "/tarjeta/infancia-demo2.jpg",
      "/tarjeta/infancia-demo3.jpg",
    ],
    audioUrl: "/tarjeta/audio-papa-demo.mp3",
    acento: "#2e5077",
    textoPrincipal: "#1a2b3c",
    textoSecundario: "#47627d",
    fondoPagina:
      "radial-gradient(circle at top, #e8f0f8 0%, #dde8f3 55%, #d3e1ef 100%)",
  },
};

interface TarjetaQRProps {
  tipo: "madre" | "padre";
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export const TarjetaQR: React.FC<TarjetaQRProps> = ({ tipo }) => {
  const params = new URLSearchParams(window.location.search);
  const esAdmin = params.get("preview") === CLAVE_PREVIEW;
  const estaActiva = CAMPANA_ACTIVA === tipo || esAdmin;

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(35);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const [showSharePanel, setShowSharePanel] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<{ src: string; alt: string } | null>(null);
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  if (!estaActiva) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#07111e] px-6 text-center text-white">
        <div className="max-w-sm rounded-3xl border border-[#00c8ff]/30 bg-white/5 p-8">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#00c8ff]">
            JMR Tech · @jmrtech.cl
          </p>
          <h1 className="mb-3 text-2xl font-bold">Edición especial en pausa</h1>
          <p className="mb-6 text-sm text-white/70">
            Nuestras tarjetas QR personalizadas se activan solo para el Día de la
            Madre y el Día del Padre.
          </p>
          <a
            href="/"
            className="inline-block rounded-full bg-[#00c8ff] px-6 py-3 text-sm font-bold text-[#07111e]"
          >
            Volver al inicio
          </a>
        </div>
      </div>
    );
  }

  const data = CONTENIDO[tipo];
  const ruta = tipo === "madre" ? "mama" : "papa";
  const urlCompartir =
    CAMPANA_ACTIVA === tipo
      ? `${window.location.origin}/${ruta}`
      : `${window.location.origin}/${ruta}?preview=${CLAVE_PREVIEW}`;

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || audioUnavailable) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setAudioUnavailable(true);
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(urlCompartir);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: data.encabezado,
          text: data.tituloFoto,
          url: urlCompartir,
        });
      } catch {
        // Usuario canceló
      }
    } else {
      handleCopyLink();
    }
  };

  const progressRatio = duration > 0 ? Math.min(1, currentTime / duration) : 0;

  return (
    <div
      className="flex min-h-screen justify-center px-4 py-6 sm:py-10"
      style={{ background: data.fondoPagina, color: data.textoPrincipal }}
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-white/80 bg-[#fffaf8]/95 shadow-2xl">
        {esAdmin && CAMPANA_ACTIVA !== tipo && (
          <div className="bg-[#0f2238] px-4 py-2 text-center text-[11px] font-bold tracking-wide text-sky-300">
            MODO PREVIEW PRIVADO · Oculto al público
          </div>
        )}

        {/* Detalles decorativos suaves */}
        <span className="pointer-events-none absolute top-14 left-5 select-none text-lg text-rose-300/70">
          ♥
        </span>
        <span className="pointer-events-none absolute top-24 right-5 select-none text-xl text-rose-300/70">
          ♥
        </span>
        <span className="pointer-events-none absolute bottom-36 right-6 select-none text-lg text-rose-300/60">
          ♥
        </span>

        {/* Encabezado */}
        <div className="px-6 pt-7 pb-4 text-center">
          <h1
            className="font-serif text-2xl font-bold tracking-tight sm:text-[26px]"
            style={{ color: data.textoPrincipal }}
          >
            <span style={{ color: data.acento }}>♥</span> {data.encabezado}{" "}
            <span style={{ color: data.acento }}>♥</span>
          </h1>
        </div>

        {/* Marco tipo Polaroid (click en infancia-demo cambia a video_infancia.mp4 y reproduce) */}
        <div className="px-7">
          <div className="relative -rotate-1 rounded-2xl border border-[#efe2dc] bg-white p-3 pb-4 shadow-md transition hover:rotate-0">
            {showVideo ? (
              <div className="relative overflow-hidden rounded-xl bg-black">
                <video
                  ref={videoRef}
                  src={data.videoInfancia}
                  controls
                  autoPlay
                  playsInline
                  onEnded={() => setShowVideo(false)}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowVideo(true)}
                aria-label="Reproducir video de infancia"
                className="group relative block w-full cursor-pointer overflow-hidden rounded-xl bg-[#f7ece8]"
              >
                <img
                  src={data.fotoPrincipal}
                  alt={data.tituloFoto}
                  className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/15 transition group-hover:bg-black/25">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-[#4a2c2a] shadow-lg transition group-hover:scale-110">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </span>
                </span>
              </button>
            )}
            <p
              className="mt-3 text-center font-serif text-base italic sm:text-lg"
              style={{ color: data.textoPrincipal }}
            >
              “{data.tituloFoto}”
            </p>
          </div>
        </div>

        {/* Reproductor de audio estilo onda */}
        <div className="px-6 pt-6">
          <audio
            ref={audioRef}
            src={data.audioUrl}
            preload="metadata"
            onLoadedMetadata={(e) => {
              const d = e.currentTarget.duration;
              if (Number.isFinite(d) && d > 0) setDuration(d);
            }}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onEnded={() => setIsPlaying(false)}
            onError={() => setAudioUnavailable(true)}
          />

          <div
            className="flex items-center gap-3 rounded-full px-4 py-2.5 text-white shadow-md"
            style={{ backgroundColor: data.acento }}
          >
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pausar mensaje" : "Reproducir mensaje"}
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 fill-white" />
              ) : (
                <Play className="ml-0.5 h-4 w-4 fill-white" />
              )}
            </button>

            <div className="flex flex-1 items-center justify-between gap-[2px]">
              {WAVEFORM_BARS.map((height, idx) => {
                const filled = idx / WAVEFORM_BARS.length <= progressRatio;
                return (
                  <span
                    key={idx}
                    className={`w-[3px] rounded-full transition-opacity ${
                      filled ? "bg-white" : "bg-white/45"
                    }`}
                    style={{ height: `${Math.round(height * 0.75)}px` }}
                  />
                );
              })}
            </div>

            <span className="shrink-0 font-mono text-[11px] font-medium">
              {formatSeconds(currentTime)} / {formatSeconds(duration)}
            </span>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Activar sonido" : "Silenciar"}
              className="shrink-0 cursor-pointer rounded-full p-1 transition hover:bg-white/20"
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>
          </div>

          <p
            className="mt-2 flex items-center justify-center gap-1.5 text-xs font-medium"
            style={{ color: data.textoSecundario }}
          >
            <Volume2 className="h-3.5 w-3.5" />
            {audioUnavailable
              ? "Agrega el archivo de audio MP3 en public/tarjeta/"
              : "Escucha mi mensaje de voz"}
          </p>
        </div>

        {/* Mensaje escrito */}
        <div className="px-7 pt-5">
          <p
            className="text-center font-serif text-sm leading-relaxed italic sm:text-[15px]"
            style={{ color: data.textoPrincipal }}
          >
            “{data.mensaje}”
          </p>
        </div>

        {/* Galería de 3 momentos */}
        <div className="px-6 pt-6">
          <h2
            className="mb-3 text-center text-sm font-bold"
            style={{ color: data.textoPrincipal }}
          >
            Nuestros momentos inolvidables
          </h2>
          <div className="grid grid-cols-3 gap-2.5">
            {data.momentos.map((src, index) => (
              <button
                key={src}
                type="button"
                onClick={() =>
                  setZoomedImage({ src, alt: `Momento ${index + 1}` })
                }
                className="group relative cursor-pointer overflow-hidden rounded-xl border border-[#efe2dc] bg-white shadow-xs"
              >
                <img
                  src={src}
                  alt={`Momento ${index + 1}`}
                  className="aspect-square w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Botón Compartir / QR (sin número de WhatsApp personal) */}
        <div className="space-y-3 px-6 pt-6 pb-7 text-center">
          <button
            type="button"
            onClick={() => setShowSharePanel((prev) => !prev)}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold text-white shadow-md transition hover:opacity-95"
            style={{ backgroundColor: data.acento }}
          >
            <QrCode className="h-4 w-4" />
            {showSharePanel ? "Ocultar QR y enlace" : "Compartir por QR o enlace"}
          </button>

          {showSharePanel && (
            <div className="mt-2 rounded-2xl border border-[#eadad4] bg-white p-4 text-center shadow-xs">
              <div className="mx-auto inline-block rounded-xl border border-[#f2e5e0] bg-white p-3">
                <QRCodeSVG
                  value={urlCompartir}
                  size={140}
                  fgColor={data.textoPrincipal}
                  bgColor="#ffffff"
                  level="M"
                />
              </div>
              <p className="mt-2 truncate font-mono text-[11px] text-[#7c524f]">
                {urlCompartir}
              </p>
              <div className="mt-3 flex justify-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#e6d5cf] bg-[#fdf7f5] px-3 py-1.5 text-xs font-semibold text-[#4a2c2a] transition hover:bg-[#f6eae6]"
                >
                  {copiedLink ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedLink ? "¡Link copiado!" : "Copiar link"}
                </button>
                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition hover:opacity-90"
                  style={{ backgroundColor: data.acento }}
                >
                  <Share2 className="h-3.5 w-3.5" />
                  Compartir
                </button>
              </div>
            </div>
          )}

          <p
            className="pt-2 text-[11px] tracking-wide"
            style={{ color: data.textoSecundario }}
          >
            Hecho con amor · JMR Tech · @jmrtech.cl
          </p>
        </div>
      </div>

      {/* Modal de zoom al hacer clic en cualquier imagen */}
      {zoomedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={zoomedImage.alt}
          onClick={() => setZoomedImage(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-lg overflow-hidden rounded-2xl bg-white p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomedImage(null)}
              aria-label="Cerrar imagen"
              className="absolute top-3 right-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={zoomedImage.src}
              alt={zoomedImage.alt}
              className="max-h-[84vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};
