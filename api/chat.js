// Backend proxy for Gemini — the API key lives ONLY in server env vars.
// Judges play free with no key. Never put GEMINI_API_KEY in GitHub code.
const hits = new Map(); // simple per-IP rate limit (best effort on serverless)

function rateLimited(ip) {
  const now = Date.now(), windowMs = 60_000, max = 30;
  const list = (hits.get(ip) || []).filter(t => now - t < windowMs);
  list.push(now); hits.set(ip, list);
  return list.length > max;
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(503).json({ error: "GEMINI_API_KEY not set on server" });

  const ip = (req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown")
    .toString().split(",")[0].trim();
  if (rateLimited(ip)) return res.status(429).json({ error: "Too many requests, slow down" });

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  const system = String(body.system || "").slice(0, 6000);
  const user = String(body.user || "").slice(0, 1000);
  if (!system || !user) return res.status(400).json({ error: "system and user are required" });

  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: "user", parts: [{ text: user }] }],
          generationConfig: { temperature: 0.85, maxOutputTokens: 500, responseMimeType: "application/json" }
        })
      }
    );
    if (!r.ok) return res.status(502).json({ error: "Gemini HTTP " + r.status });
    const data = await r.json();
    const parts = data?.candidates?.[0]?.content?.parts || [];
    const text = parts.map(p => p.text || "").join("").trim();
    if (!text) return res.status(502).json({ error: "Empty Gemini reply" });
    return res.status(200).json({ text, model });
  } catch (e) {
    return res.status(502).json({ error: "Backend failed: " + e.message });
  }
};
