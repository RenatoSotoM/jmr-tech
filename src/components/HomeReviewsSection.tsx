import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import {
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Lock,
  MessageSquarePlus,
  Star,
  Trash2,
  Unlock,
  X,
} from "lucide-react";
import { LOYAL_CLIENTS } from "../data/clients";
import { HOME_REVIEWS } from "../data/reviews";

interface ApiReview {
  id: string;
  nombre: string;
  negocio: string;
  servicio?: string;
  logoUrl?: string;
  estrellas: number;
  comentario: string;
  createdAt: string;
}

interface ReviewsApiResponse {
  resenas: ApiReview[];
  promedio: number;
  total: number;
}

const ADMIN_STORAGE_KEY = "jmr_reviews_admin_token";
const SERVICE_OPTIONS = ["Sitio Web", "Herramientas Pyme", "Otro"] as const;
const MAX_LOGO_BASE64_LENGTH = 40000;
const MAX_RAW_FILE_BYTES = 5 * 1024 * 1024;

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
}

function compressLogoToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("No se pudo leer la imagen."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Archivo de imagen inválido."));
      img.onload = () => {
        const maxSide = 120;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("No se pudo procesar la imagen."));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        let dataUrl = canvas.toDataURL("image/webp", 0.8);
        if (dataUrl.length > MAX_LOGO_BASE64_LENGTH) {
          dataUrl = canvas.toDataURL("image/jpeg", 0.72);
        }
        if (dataUrl.length > MAX_LOGO_BASE64_LENGTH) {
          reject(
            new Error("La imagen sigue siendo pesada. Prueba con otra más simple.")
          );
          return;
        }
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function HomeReviewsSection() {
  const [reviews, setReviews] = useState<ApiReview[]>(() =>
    HOME_REVIEWS.map((r) => ({
      id: r.id,
      nombre: r.client,
      negocio: r.service,
      servicio: r.servicio,
      logoUrl: r.logoUrl,
      estrellas: r.rating,
      comentario: r.quote,
      createdAt: "",
    }))
  );
  const [average, setAverage] = useState<number>(5);
  const [total, setTotal] = useState<number>(HOME_REVIEWS.length);
  const [brokenLogos, setBrokenLogos] = useState<Record<string, boolean>>({});

  // Modal "Dejar mi reseña"
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [nombre, setNombre] = useState("");
  const [negocio, setNegocio] = useState("");
  const [servicio, setServicio] = useState<string>(SERVICE_OPTIONS[0]);
  const [logoUrl, setLogoUrl] = useState("");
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
  const [actionError, setActionError] = useState<string | null>(null);

  const carouselRef = useRef<HTMLDivElement>(null);

  const applySummary = (data: ReviewsApiResponse) => {
    if (Array.isArray(data.resenas) && data.resenas.length > 0) {
      setReviews(data.resenas);
      setAverage(typeof data.promedio === "number" ? data.promedio : 5);
      setTotal(typeof data.total === "number" ? data.total : data.resenas.length);
    }
  };

  useEffect(() => {
    let active = true;
    const loadReviews = async () => {
      try {
        const res = await fetch("/api/resenas");
        if (!res.ok) return;
        const data: ReviewsApiResponse = await res.json();
        if (active) applySummary(data);
      } catch {
        // En desarrollo local sin API activa mantiene la reseña base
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
    el.scrollBy({ left: direction === "left" ? -320 : 320, behavior: "smooth" });
  };

  const handleLogoFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setFormError(null);
    if (!file.type.startsWith("image/")) {
      setFormError("Selecciona un archivo de imagen válido (PNG, JPG o WebP).");
      return;
    }
    if (file.size > MAX_RAW_FILE_BYTES) {
      setFormError("La imagen no puede superar los 5 MB.");
      return;
    }

    try {
      const compressed = await compressLogoToDataUrl(file);
      setLogoUrl(compressed);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "No se pudo procesar el logo."
      );
    }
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
          servicio,
          logoUrl: logoUrl.trim(),
          estrellas,
          comentario: comentario.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setFormError(data?.error || "No se pudo publicar la reseña.");
        return;
      }

      applySummary(data);
      setNombre("");
      setNegocio("");
      setServicio(SERVICE_OPTIONS[0]);
      setLogoUrl("");
      setEstrellas(5);
      setComentario("");
      setIsModalOpen(false);
    } catch {
      setFormError("No se pudo conectar con el servidor de reseñas.");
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
    setActionError(null);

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
        setActionError("Token de administrador inválido.");
        return;
      }

      if (!res.ok) {
        setActionError(data?.error || "No se pudo eliminar la reseña.");
        return;
      }

      if (Array.isArray(data.resenas) && data.resenas.length === 0) {
        setReviews([]);
        setAverage(0);
        setTotal(0);
      } else {
        applySummary(data);
      }
    } catch {
      setActionError("Error de red al eliminar la reseña.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section
      id="clientes"
      aria-labelledby="clientes-heading"
      className="scroll-mt-20 border-t py-16 lg:py-24"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span
              className="inline-block rounded-full px-3 py-1 text-xs font-bold"
              style={{
                backgroundColor: "var(--bg-elevated)",
                color: "var(--accent)",
              }}
            >
              Reseñas
            </span>

            {adminToken ? (
              <button
                type="button"
                onClick={handleExitAdmin}
                title="Salir de modo admin"
                aria-label="Salir de modo admin"
                className="cursor-pointer rounded-md p-1 transition hover:opacity-75"
                style={{ color: "var(--accent)" }}
              >
                <Unlock className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowAdminPrompt((prev) => !prev)}
                title="Modo moderación"
                aria-label="Modo moderación"
                className="cursor-pointer rounded-md p-1 opacity-40 transition hover:opacity-100"
                style={{ color: "var(--text-secondary)" }}
              >
                <Lock className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <h2
            id="clientes-heading"
            className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl"
            style={{ color: "var(--text-primary)" }}
          >
            Reseñas de clientes
          </h2>

          <div className="mt-3 flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
            <div
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-bold"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            >
              <Star
                className="h-4 w-4 fill-current"
                style={{ color: "var(--accent)" }}
              />
              <span>{total > 0 ? average.toFixed(1) : "0.0"} / 5.0</span>
            </div>
            <span style={{ color: "var(--text-secondary)" }}>
              {total} {total === 1 ? "reseña" : "reseñas"}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {visibleReviews.length > 1 && (
            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={() => scrollCarousel("left")}
                aria-label="Deslizar reseñas a la izquierda"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition hover:opacity-80"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel("right")}
                aria-label="Deslizar reseñas a la derecha"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition hover:opacity-80"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition hover:opacity-90 sm:text-sm"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-contrast)",
            }}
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
          className="mb-5 flex flex-wrap items-center gap-2 rounded-xl border p-3 text-xs"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <input
            type="password"
            value={tokenInput}
            onChange={(e) => setTokenInput(e.target.value)}
            placeholder="Ingresa ADMIN_TOKEN para moderar"
            className="min-w-[210px] flex-1 rounded-lg border px-3 py-1.5 outline-none"
            style={{
              backgroundColor: "var(--bg-base)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          />
          <button
            type="submit"
            className="cursor-pointer rounded-lg px-3 py-1.5 font-semibold transition hover:opacity-90"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-contrast)",
            }}
          >
            Activar
          </button>
          <button
            type="button"
            onClick={() => setShowAdminPrompt(false)}
            className="cursor-pointer rounded-lg px-2.5 py-1.5"
            style={{ color: "var(--text-secondary)" }}
          >
            Cancelar
          </button>
        </form>
      )}

      {actionError && (
        <p className="mb-4 text-xs font-medium text-rose-500">{actionError}</p>
      )}

      {/* Carrusel deslizable de reseñas */}
      {visibleReviews.length === 0 ? (
        <div
          className="rounded-2xl border p-6 text-center text-sm"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
            color: "var(--text-secondary)",
          }}
        >
          Aún no hay reseñas publicadas. ¡Sé el primero en contar tu experiencia!
        </div>
      ) : (
        <div
          ref={carouselRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3"
        >
          {visibleReviews.map((review) => {
            const hasLogo =
              Boolean(review.logoUrl) && !brokenLogos[`rev-${review.id}`];

            return (
              <article
                key={review.id}
                className="flex w-[280px] shrink-0 snap-start flex-col justify-between rounded-2xl border p-5 sm:w-[330px]"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      {hasLogo ? (
                        <img
                          src={review.logoUrl}
                          alt={`Logo de ${review.nombre}`}
                          onError={() =>
                            setBrokenLogos((prev) => ({
                              ...prev,
                              [`rev-${review.id}`]: true,
                            }))
                          }
                          className="h-10 w-10 shrink-0 rounded-full border bg-white object-cover"
                          style={{ borderColor: "var(--border-subtle)" }}
                        />
                      ) : (
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
                          style={{
                            backgroundColor: "var(--accent)",
                            color: "var(--accent-contrast)",
                          }}
                        >
                          {getInitials(review.nombre)}
                        </div>
                      )}

                      <div className="min-w-0">
                        <h3
                          className="truncate text-sm font-bold"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {review.nombre}
                        </h3>
                        {review.negocio && (
                          <p
                            className="truncate text-[11px]"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            {review.negocio}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-3.5 w-3.5 ${
                            star <= review.estrellas
                              ? "fill-current"
                              : "opacity-20"
                          }`}
                          style={{ color: "var(--accent)" }}
                        />
                      ))}
                    </div>
                  </div>

                  {review.servicio && (
                    <span
                      className="mt-3 inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold"
                      style={{
                        backgroundColor: "var(--bg-base)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      {review.servicio}
                    </span>
                  )}

                  <p
                    className="mt-3 text-xs leading-relaxed italic sm:text-sm"
                    style={{ color: "var(--text-primary)" }}
                  >
                    “{review.comentario}”
                  </p>
                </div>

                {adminToken && (
                  <div
                    className="mt-4 flex justify-end border-t pt-3"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <button
                      type="button"
                      disabled={deletingId === review.id}
                      onClick={() => handleDeleteReview(review.id)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-rose-400/50 bg-rose-500/10 px-2.5 py-1 text-[11px] font-semibold text-rose-500 transition hover:bg-rose-500/20 disabled:opacity-50"
                    >
                      <Trash2 className="h-3 w-3" />
                      {deletingId === review.id ? "..." : "Eliminar"}
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Bloque minimalista: Solo logos clicables centrados */}
      {LOYAL_CLIENTS.length > 0 && (
        <div
          className="mt-10 border-t pt-8 text-center"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <p
            className="text-xs font-semibold uppercase tracking-[0.16em]"
            style={{ color: "var(--text-secondary)" }}
          >
            Quienes confiaron en nosotros
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {LOYAL_CLIENTS.map((client) => {
              const hasLogo =
                Boolean(client.logoUrl) && !brokenLogos[`client-${client.id}`];

              const logoNode = hasLogo ? (
                <img
                  src={client.logoUrl}
                  alt={client.nombre}
                  className="h-16 w-16 rounded-full border-2 bg-white object-cover shadow-xs transition-all duration-200 group-hover:scale-105 group-hover:border-[var(--accent)] group-hover:shadow-md sm:h-20 sm:w-20"
                  style={{ borderColor: "var(--border-subtle)" }}
                  onError={() =>
                    setBrokenLogos((prev) => ({
                      ...prev,
                      [`client-${client.id}`]: true,
                    }))
                  }
                />
              ) : (
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-full border-2 text-sm font-extrabold shadow-xs transition-all duration-200 group-hover:scale-105 sm:h-20 sm:w-20"
                  style={{
                    backgroundColor: "var(--accent)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--accent-contrast)",
                  }}
                >
                  {getInitials(client.nombre)}
                </div>
              );

              return client.link ? (
                <a
                  key={client.id}
                  href={client.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={client.nombre}
                  aria-label={`Visitar sitio web de ${client.nombre}`}
                  className="group inline-flex cursor-pointer items-center justify-center rounded-full"
                >
                  {logoNode}
                </a>
              ) : (
                <div
                  key={client.id}
                  title={client.nombre}
                  className="group inline-flex items-center justify-center rounded-full"
                >
                  {logoNode}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Modal para escribir reseña en el mismo sitio */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Dejar mi reseña"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border shadow-2xl"
            style={{
              backgroundColor: "var(--bg-base)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between border-b px-5 py-4"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <h3 className="text-base font-bold">Dejar mi reseña</h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Cerrar modal"
                className="cursor-pointer rounded-lg p-1 transition hover:opacity-75"
                style={{ color: "var(--text-secondary)" }}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={handleSubmitReview}
              className="space-y-4 overflow-y-auto p-5 text-sm"
            >
              <div>
                <label
                  className="mb-1 block text-xs font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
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
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    className="mb-1 block text-xs font-medium"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Emprendimiento / Rubro
                  </label>
                  <input
                    type="text"
                    maxLength={60}
                    value={negocio}
                    onChange={(e) => setNegocio(e.target.value)}
                    placeholder="Ej: Pastelería"
                    className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>

                <div>
                  <label
                    className="mb-1 block text-xs font-medium"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Servicio contratado
                  </label>
                  <select
                    value={servicio}
                    onChange={(e) => setServicio(e.target.value)}
                    className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  className="mb-1.5 block text-xs font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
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
                            : "opacity-25"
                        }`}
                      />
                    </button>
                  ))}
                  <span
                    className="ml-2 text-xs font-semibold"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {estrellas} / 5
                  </span>
                </div>
              </div>

              <div>
                <div
                  className="mb-1 flex items-center justify-between text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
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
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <div>
                <label
                  className="mb-1 block text-xs font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Logo de tu negocio (opcional)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="url"
                    value={logoUrl.startsWith("data:") ? "" : logoUrl}
                    onChange={(e) => setLogoUrl(e.target.value)}
                    placeholder="Pega URL o sube una imagen"
                    className="min-w-0 flex-1 rounded-xl border px-3 py-2 text-xs outline-none"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                  />
                  <label
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition hover:opacity-80"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <ImagePlus
                      className="h-3.5 w-3.5"
                      style={{ color: "var(--accent)" }}
                    />
                    Subir
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleLogoFileChange}
                      className="hidden"
                    />
                  </label>
                </div>

                {logoUrl && (
                  <div className="mt-2 flex items-center justify-between rounded-xl border px-3 py-1.5 text-xs"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <img
                        src={logoUrl}
                        alt="Vista previa del logo"
                        className="h-7 w-7 rounded-full border bg-white object-cover"
                      />
                      <span style={{ color: "var(--text-secondary)" }}>
                        Logo listo
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLogoUrl("")}
                      className="cursor-pointer font-semibold text-rose-500"
                    >
                      Quitar
                    </button>
                  </div>
                )}
              </div>

              {formError && (
                <p className="text-xs font-medium text-rose-500">{formError}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl py-2.5 text-sm font-bold transition hover:opacity-90 disabled:opacity-50"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-contrast)",
                }}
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
