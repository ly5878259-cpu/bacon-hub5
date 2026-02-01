import { kv } from '@vercel/kv';

export default async function handler(req, res) {
  const { url, code } = req.query;

  if (!url || !code) {
    return res.status(400).send("Missing url or code");
  }

  await kv.set(code, url);
  res.json({ ok: true });
}
