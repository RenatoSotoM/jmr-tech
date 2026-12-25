import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN!,
});

const KEY = 'jmr_tech_receipts';

export default async function handler(req: any, res: any) {
  const password = req.headers['x-admin-password'];
  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Contraseña incorrecta o no configurada.' });
  }

  try {
    if (req.method === 'GET') {
      const data = (await redis.get<any[]>(KEY)) || [];
      return res.status(200).json(data);
    }

    if (req.method === 'POST') {
      const { record, overwrite = false } = req.body || {};
      if (!record?.folio) {
        return res.status(400).json({ error: 'Falta el folio del documento.' });
      }

      const list = (await redis.get<any[]>(KEY)) || [];
      const existing = list.find((r) => r.folio === record.folio);

      if (existing && !overwrite) {
        return res.status(409).json({
          error: 'El folio ya existe en el historial.',
          existing,
        });
      }

      const updated = [record, ...list.filter((r) => r.folio !== record.folio)];
      await redis.set(KEY, updated);
      return res.status(200).json(updated);
    }

    if (req.method === 'DELETE') {
      const folio = req.query.folio as string;
      if (!folio) {
        return res.status(400).json({ error: 'Falta el folio a eliminar.' });
      }
      const list = (await redis.get<any[]>(KEY)) || [];
      const updated = list.filter((r) => r.folio !== folio);
      await redis.set(KEY, updated);
      return res.status(200).json(updated);
    }

    return res.status(405).json({ error: 'Método no permitido.' });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Error interno del servidor.' });
  }
}
