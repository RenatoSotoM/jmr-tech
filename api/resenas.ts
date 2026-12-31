import { Redis } from "@upstash/redis";

interface Review {
  id: string;
  nombre: string;
  negocio: string;
  servicio?: string;
  logoUrl?: string;
  estrellas: number;
  comentario: string;
  createdAt: string;
}

const KEY = "jmr_tech_reviews";

const redisUrl =
  process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const redisToken =
  process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

const redis =
  redisUrl && redisToken
    ? new Redis({ url: redisUrl, token: redisToken })
    : null;

// Fallback en memoria solo para desarrollo local sin variables de Redis
let memoryReviews: Review[] = [];

async function readReviews(): Promise<Review[]> {
  if (redis) {
    return (await redis.get<Review[]>(KEY)) || [];
  }
  return memoryReviews;
}

async function writeReviews(reviews: Review[]): Promise<void> {
  if (redis) {
    await redis.set(KEY, reviews);
    return;
  }
  memoryReviews = reviews;
}

function buildSummary(reviews: Review[]) {
  const sorted = [...reviews].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  const total = sorted.length;
  const promedio =
    total > 0
      ? Number(
          (
            sorted.reduce((sum, item) => sum + Number(item.estrellas || 0), 0) /
            total
          ).toFixed(1)
        )
      : 0;

  return { resenas: sorted, promedio, total };
}

export default async function handler(req: any, res: any) {
  try {
    if (req.method === "GET") {
      const reviews = await readReviews();
      return res.status(200).json(buildSummary(reviews));
    }

    if (req.method === "POST") {
      const body = req.body || {};
      const nombre = typeof body.nombre === "string" ? body.nombre.trim() : "";
      const negocio = typeof body.negocio === "string" ? body.negocio.trim() : "";
      const servicio =
        typeof body.servicio === "string" ? body.servicio.trim() : "";
      const logoUrl =
        typeof body.logoUrl === "string" ? body.logoUrl.trim() : "";
      const comentario =
        typeof body.comentario === "string" ? body.comentario.trim() : "";
      const estrellas = Number(body.estrellas);

      if (nombre.length < 2 || nombre.length > 60) {
        return res
          .status(400)
          .json({ error: "El nombre debe tener entre 2 y 60 caracteres." });
      }

      if (negocio.length > 60) {
        return res
          .status(400)
          .json({ error: "El nombre del negocio no puede superar 60 caracteres." });
      }

      if (servicio.length > 40) {
        return res
          .status(400)
          .json({ error: "El servicio no puede superar 40 caracteres." });
      }

      if (logoUrl.length > 0) {
        const isSafeUrl =
          logoUrl.startsWith("https://") ||
          logoUrl.startsWith("http://") ||
          logoUrl.startsWith("/") ||
          /^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(logoUrl);

        if (!isSafeUrl) {
          return res.status(400).json({
            error: "El formato del logo no es válido.",
          });
        }

        if (logoUrl.length > 45000) {
          return res.status(400).json({
            error: "El logo es demasiado pesado. Usa una imagen más liviana.",
          });
        }
      }

      if (!Number.isInteger(estrellas) || estrellas < 1 || estrellas > 5) {
        return res
          .status(400)
          .json({ error: "Las estrellas deben ser un número entero entre 1 y 5." });
      }

      if (comentario.length < 5 || comentario.length > 400) {
        return res.status(400).json({
          error: "El comentario debe tener entre 5 y 400 caracteres.",
        });
      }

      const newReview: Review = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        nombre,
        negocio,
        ...(servicio ? { servicio } : {}),
        ...(logoUrl ? { logoUrl } : {}),
        estrellas,
        comentario,
        createdAt: new Date().toISOString(),
      };

      const existing = await readReviews();
      const updated = [newReview, ...existing];
      await writeReviews(updated);

      return res.status(201).json({
        review: newReview,
        ...buildSummary(updated),
      });
    }

    if (req.method === "DELETE") {
      const authHeader = req.headers?.authorization || "";
      const token = authHeader.startsWith("Bearer ")
        ? authHeader.slice(7).trim()
        : "";

      if (!process.env.ADMIN_TOKEN || token !== process.env.ADMIN_TOKEN) {
        return res.status(401).json({ error: "No autorizado." });
      }

      const id = typeof req.query?.id === "string" ? req.query.id.trim() : "";
      if (!id) {
        return res.status(400).json({ error: "Falta el id de la reseña." });
      }

      const existing = await readReviews();
      const updated = existing.filter((item) => item.id !== id);
      await writeReviews(updated);

      return res.status(200).json(buildSummary(updated));
    }

    return res.status(405).json({ error: "Método no permitido." });
  } catch (err: any) {
    return res
      .status(500)
      .json({ error: err?.message || "Error interno del servidor." });
  }
}
