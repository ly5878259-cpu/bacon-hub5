import { kv } from '@vercel/kv';

export default async function handler(req, res) {
  const { code } = req.query;

  const url = await kv.get(code);
  if (!url) return res.json({ result: "Invalid" });

  const api = `https://private-api-beta.vercel.app/api/Bypass?url=`;

  try {
    const r = await fetch(api);
    const data = await r.json();
    res.json({ result: data.result });
  } catch {
    res.json({ result: url });
  }
}
