import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Lock,
  MessageSquarePlus,
  Star,
  Trash2,
  Unlock,
  X,
} from "lucide-react";
import { clientesConfiaron } from "../data/clientes";

interface Review {
  id: string;
  nombre: string;
  negocio: string;
  estrellas: number;
  comentario: string;
  createdAt: string;
}

interface ReviewsApiResponse {
  resenas: Review[];
  promedio: number;
  total: number;
}

const ADMIN_STORAGE_KEY = "jmr_reviews_admin_token";

function formatReviewDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("es-CL", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [average, setAverage] = useState<number>(0);
  const [total, setTotal] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Modal "Dejar mi reseña"
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [nombre, setNombre] = useState("");
  const [negocio, setNegocio] = useState("");
  const [estrellas, setEstrellas] = useState(5);
  const [comentario, setComentario] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Modo admin discreto
  const [adminToken, setAdminToken] = useState<string>(() => {
    if (typeof window === "undefined") return "";
    return sessionStorage.getItem(ADMIN_STORAGE_KEY) || "";
  });
  const [showAdminPrompt, setShowAdminPrompt] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    const isAdminQuery =
      new URLSearchParams(window.location.search).get("admin") === "1";
    return isAdminQuery && !sessionStorage.getItem(ADMIN_STORAGE_KEY);
  });
  const [tokenInput, setTokenInput] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [brokenLogos, setBrokenLogos] = useState<Record<string, boolean>>({});

  const carouselRef = useRef<HTMLDivElement>(null);

  const applySummary = (data: ReviewsApiResponse) => {
    setReviews(Array.isArray(data.resenas) ? data.resenas : []);
    setAverage(typeof data.promedio === "number" ? data.promedio : 0);
    setTotal(typeof data.total === "number" ? data.total : 0);
  };

  useEffect(() => {
    let active = true;
    const loadReviews = async () => {
      try {
        const res = await fetch("/api/resenas");
        if (!res.ok) throw new Error("No se pudieron cargar las reseñas.");
        const data: ReviewsApiResponse = await res.json();
        if (active) applySummary(data);
      } catch {
        if (active) setErrorMsg("No se pudieron cargar las reseñas en este momento.");
      } finally {
        if (active) setLoading(false);
      }
    };
    loadReviews();
    return () => {
      active = false;
    };
  }, []);

  const visibleReviews = reviews.slice(0, 10);

  const scrollCarousel = (direction: "left" | "right") => {
    const el = carouselRef.current;
    if (!el) return;
    const offset = direction === "left" ? -320 : 320;
    el.scrollBy({ left: offset, behavior: "smooth" });
  };

  const handleSubmitReview = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/resenas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombre.trim(),
          negocio: negocio.trim(),
          estrellas,
          comentario: comentario.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setFormError(data?.error || "Error al publicar la reseña.");
        return;
      }

      applySummary(data);
      setNombre("");
      setNegocio("");
      setEstrellas(5);
      setComentario("");
      setIsModalOpen(false);
    } catch {
      setFormError("Error de conexión al publicar tu reseña.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveAdminToken = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = tokenInput.trim();
    if (!cleaned) return;
    sessionStorage.setItem(ADMIN_STORAGE_KEY, cleaned);
    setAdminToken(cleaned);
    setTokenInput("");
    setShowAdminPrompt(false);
  };

  const handleExitAdmin = () => {
    sessionStorage.removeItem(ADMIN_STORAGE_KEY);
    setAdminToken("");
    setShowAdminPrompt(false);
  };

  const handleDeleteReview = async (id: string) => {
    if (!adminToken) return;
    setDeletingId(id);
    setErrorMsg(null);

    try {
      const res = await fetch(`/api/resenas?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${adminToken}` },
      });

      const data = await res.json();
      if (res.status === 401) {
        sessionStorage.removeItem(ADMIN_STORAGE_KEY);
        setAdminToken("");
        setShowAdminPrompt(true);
        setErrorMsg("Token de administrador inválido.");
        return;
      }

      if (!res.ok) {
        setErrorMsg(data?.error || "No se pudo eliminar la reseña.");
        return;
      }

      applySummary(data);
    } catch {
      setErrorMsg("Error de red al eliminar la reseña.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section
      id="resenas"
      className="border-t border-[#c5d4e6] px-4 py-12 sm:px-5 sm:py-16 dark:border-[#2a4361]"
    >
      <div className="mx-auto max-w-6xl">
        {/* Cabecera */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold tracking-tight text-[#0f2238] sm:text-3xl dark:text-[#e8eef5]">
                Quienes confiaron en nuestro trabajo
              </h2>

              {/* Candado discreto de modo admin */}
              {adminToken ? (
                <button
                  type="button"
                  onClick={handleExitAdmin}
                  title="Salir de modo admin"
                  aria-label="Salir de modo admin"
                  className="cursor-pointer rounded-md p-1 text-blue-700 transition hover:bg-[#dde6f0] dark:text-sky-400 dark:hover:bg-[#17283d]"
                >
                  <Unlock className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowAdminPrompt((prev) => !prev)}
                  title="Modo moderación"
                  aria-label="Modo moderación"
                  className="cursor-pointer rounded-md p-1 text-[#3b5573]/50 transition hover:text-[#0f2238] dark:text-[#b8cbe0]/40 dark:hover:text-[#e8eef5]"
                >
                  <Lock className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <p className="mt-1.5 text-sm text-[#3b5573] dark:text-[#b8cbe0]">
              Negocios reales que ya cuentan con su web o sistema propio.
            </p>
          </div>
        </div>

        {/* Franja de logos de clientes */}
        <div className="mb-6">
          {clientesConfiaron.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#c5d4e6] bg-[#f4f7fb]/80 px-4 py-3 text-center text-xs font-medium text-[#3b5573] dark:border-[#2a4361] dark:bg-[#17283d]/70 dark:text-[#b8cbe0]">
              Tu marca puede ser la próxima en aparecer aquí
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {clientesConfiaron.map((cliente) => {
                if (brokenLogos[cliente.id]) return null;
                const href = cliente.webUrl || cliente.instagramUrl;
                const linkLabel = cliente.webUrl
                  ? `Visitar web de ${cliente.nombre}`
                  : cliente.instagramUrl
                    ? `Ver Instagram de ${cliente.nombre}`
                    : `${cliente.nombre} · ${cliente.rubro}`;

                const pillContent = (
                  <div
                    className={`flex h-28 w-28 items-center justify-center overflow-hidden rounded-t-full rounded-bl-full rounded-br-2xl border-[3px] border-[#dce9f9] bg-white opacity-90 grayscale transition duration-200 hover:scale-105 hover:opacity-100 hover:grayscale-0 sm:h-32 sm:w-32 dark:border-[#cfe2fa] dark:bg-[#e8eef5] ${
                      href ? "cursor-pointer" : ""
                    }`}
                  >
                    <img
                      src={cliente.logoUrl}
                      alt={cliente.nombre}
                      loading="lazy"
                      onError={() =>
                        setBrokenLogos((prev) => ({ ...prev, [cliente.id]: true }))
                      }
                      className="h-full w-full object-cover"
                    />
                  </div>
                );

                return href ? (
                  <a
                    key={cliente.id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={linkLabel}
                    aria-label={linkLabel}
                    className="cursor-pointer"
                  >
                    {pillContent}
                  </a>
                ) : (
                  <div key={cliente.id} title={linkLabel}>
                    {pillContent}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Barra de promedio + controles de carrusel y botón Dejar mi reseña */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Promedio y total sobre TODAS las reseñas */}
          <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#c5d4e6] bg-[#f4f7fb] px-3 py-1 font-bold text-[#0f2238] dark:border-[#2a4361] dark:bg-[#17283d] dark:text-[#e8eef5]">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span>{total > 0 ? average.toFixed(1) : "0.0"} / 5.0</span>
            </div>
            <span className="text-[#3b5573] dark:text-[#b8cbe0]">
              {total} {total === 1 ? "reseña" : "reseñas"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {visibleReviews.length > 1 && (
              <div className="hidden items-center gap-1.5 sm:flex">
                <button
                  type="button"
                  onClick={() => scrollCarousel("left")}
                  aria-label="Deslizar reseñas a la izquierda"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#c5d4e6] bg-[#f4f7fb] text-[#0f2238] transition hover:bg-[#dde6f0] dark:border-[#2a4361] dark:bg-[#17283d] dark:text-[#e8eef5] dark:hover:bg-[#1e334d]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel("right")}
                  aria-label="Deslizar reseñas a la derecha"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#c5d4e6] bg-[#f4f7fb] text-[#0f2238] transition hover:bg-[#dde6f0] dark:border-[#2a4361] dark:bg-[#17283d] dark:text-[#e8eef5] dark:hover:bg-[#1e334d]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-xs font-bold text-[#f8fafc] transition hover:bg-sky-600 sm:text-sm dark:bg-sky-400 dark:text-[#0f172a] dark:hover:bg-blue-400"
            >
              <MessageSquarePlus className="h-4 w-4" />
              Dejar mi reseña
            </button>
          </div>
        </div>

        {/* Input discreto para ADMIN_TOKEN */}
        {showAdminPrompt && !adminToken && (
          <form
            onSubmit={handleSaveAdminToken}
            className="mb-5 flex flex-wrap items-center gap-2 rounded-xl border border-[#c5d4e6] bg-[#f4f7fb] p-3 text-xs dark:border-[#2a4361] dark:bg-[#17283d]"
          >
            <input
              type="password"
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              placeholder="Ingresa ADMIN_TOKEN para moderar"
              className="min-w-[210px] flex-1 rounded-lg border border-[#c5d4e6] bg-[#e8eef5] px-3 py-1.5 text-[#0f2238] outline-none focus:border-blue-700 dark:border-[#2a4361] dark:bg-[#101c2b] dark:text-[#e8eef5] dark:focus:border-sky-400"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-lg bg-blue-700 px-3 py-1.5 font-semibold text-[#f8fafc] transition hover:bg-sky-600 dark:bg-sky-400 dark:text-[#0f172a]"
            >
              Activar
            </button>
            <button
              type="button"
              onClick={() => setShowAdminPrompt(false)}
              className="cursor-pointer rounded-lg px-2.5 py-1.5 text-[#3b5573] hover:bg-[#dde6f0] dark:text-[#b8cbe0] dark:hover:bg-[#101c2b]"
            >
              Cancelar
            </button>
          </form>
        )}

        {errorMsg && (
          <p className="mb-4 text-xs font-medium text-rose-600 dark:text-rose-400">
            {errorMsg}
          </p>
        )}

        {/* Carrusel horizontal deslizable (máx 10 reseñas) */}
        {loading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-40 animate-pulse rounded-2xl border border-[#c5d4e6] bg-[#f4f7fb] dark:border-[#2a4361] dark:bg-[#17283d]"
              />
            ))}
          </div>
        ) : visibleReviews.length === 0 ? (
          <div className="rounded-2xl border border-[#c5d4e6] bg-[#f4f7fb] p-6 text-center text-sm text-[#3b5573] dark:border-[#2a4361] dark:bg-[#17283d] dark:text-[#b8cbe0]">
            Aún no hay reseñas publicadas. ¡Sé el primero en contar tu experiencia!
          </div>
        ) : (
          <div
            ref={carouselRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3"
          >
            {visibleReviews.map((review) => (
              <article
                key={review.id}
                className="flex w-[280px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#c5d4e6] bg-[#f4f7fb] p-5 sm:w-[320px] dark:border-[#2a4361] dark:bg-[#17283d]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-3.5 w-3.5 ${
                            star <= review.estrellas
                              ? "fill-amber-400 text-amber-400"
                              : "text-slate-300 dark:text-slate-600"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] text-[#3b5573] dark:text-[#b8cbe0]">
                      {formatReviewDate(review.createdAt)}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#0f2238] sm:text-sm dark:text-[#e8eef5]">
                    “{review.comentario}”
                  </p>
                </div>

                <div className="mt-4 flex items-end justify-between gap-2 border-t border-[#c5d4e6] pt-3 dark:border-[#2a4361]">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-[#0f2238] dark:text-[#e8eef5]">
                      {review.nombre}
                    </p>
                    {review.negocio && (
                      <p className="truncate text-[11px] text-blue-700 dark:text-sky-400">
                        {review.negocio}
                      </p>
                    )}
                  </div>

                  {adminToken && (
                    <button
                      type="button"
                      disabled={deletingId === review.id}
                      onClick={() => handleDeleteReview(review.id)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-rose-300 bg-rose-50 px-2 py-1 text-[11px] font-semibold text-rose-700 transition hover:bg-rose-100 disabled:opacity-50 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-300 dark:hover:bg-rose-500/25"
                    >
                      <Trash2 className="h-3 w-3" />
                      {deletingId === review.id ? "..." : "Eliminar"}
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Modal "Dejar mi reseña" */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Dejar mi reseña"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-[#c5d4e6] bg-[#f4f7fb] text-[#0f2238] shadow-xl dark:border-[#2a4361] dark:bg-[#17283d] dark:text-[#e8eef5]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#c5d4e6] px-5 py-4 dark:border-[#2a4361]">
              <h3 className="text-base font-bold text-[#0f2238] dark:text-[#e8eef5]">
                Dejar mi reseña
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Cerrar modal"
                className="cursor-pointer rounded-lg p-1 text-[#3b5573] transition hover:bg-[#e8eef5] hover:text-[#0f2238] dark:text-[#b8cbe0] dark:hover:bg-[#101c2b]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={handleSubmitReview}
              className="space-y-4 overflow-y-auto p-5 text-sm"
            >
              <div>
                <label className="mb-1 block text-xs font-medium text-[#3b5573] dark:text-[#b8cbe0]">
                  Tu nombre *
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={60}
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej: Camila Rojas"
                  className="w-full rounded-xl border border-[#c5d4e6] bg-[#e8eef5] px-3 py-2 text-sm text-[#0f2238] outline-none transition focus:border-blue-700 dark:border-[#2a4361] dark:bg-[#101c2b] dark:text-[#e8eef5] dark:focus:border-sky-400"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#3b5573] dark:text-[#b8cbe0]">
                  Negocio o rubro (opcional)
                </label>
                <input
                  type="text"
                  maxLength={60}
                  value={negocio}
                  onChange={(e) => setNegocio(e.target.value)}
                  placeholder="Ej: Pastelería Dulce Sur"
                  className="w-full rounded-xl border border-[#c5d4e6] bg-[#e8eef5] px-3 py-2 text-sm text-[#0f2238] outline-none transition focus:border-blue-700 dark:border-[#2a4361] dark:bg-[#101c2b] dark:text-[#e8eef5] dark:focus:border-sky-400"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#3b5573] dark:text-[#b8cbe0]">
                  Calificación
                </label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setEstrellas(star)}
                      aria-label={`${star} estrellas`}
                      className="cursor-pointer rounded-lg p-1 transition hover:scale-110"
                    >
                      <Star
                        className={`h-6 w-6 ${
                          star <= estrellas
                            ? "fill-amber-400 text-amber-400"
                            : "text-slate-300 dark:text-slate-600"
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-xs font-semibold text-[#3b5573] dark:text-[#b8cbe0]">
                    {estrellas} / 5
                  </span>
                </div>
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between text-xs text-[#3b5573] dark:text-[#b8cbe0]">
                  <label className="font-medium">Comentario *</label>
                  <span>{comentario.length}/400</span>
                </div>
                <textarea
                  required
                  minLength={5}
                  maxLength={400}
                  rows={3}
                  value={comentario}
                  onChange={(e) => setComentario(e.target.value)}
                  placeholder="Cuéntanos cómo fue tu experiencia trabajando con JMR Tech..."
                  className="w-full rounded-xl border border-[#c5d4e6] bg-[#e8eef5] px-3 py-2 text-sm text-[#0f2238] outline-none transition focus:border-blue-700 dark:border-[#2a4361] dark:bg-[#101c2b] dark:text-[#e8eef5] dark:focus:border-sky-400"
                />
              </div>

              {formError && (
                <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-[#f8fafc] transition hover:bg-sky-600 disabled:opacity-50 dark:bg-sky-400 dark:text-[#0f172a] dark:hover:bg-blue-400"
              >
                {submitting ? "Publicando..." : "Publicar reseña"}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
