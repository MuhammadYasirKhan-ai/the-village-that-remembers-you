// Backend proxy for ElevenLabs voices — key + voice IDs live ONLY in env vars.
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < 60_000);
  list.push(now); hits.set(ip, list);
  return list.length > 30;
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });

  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) return res.status(503).json({ error: "ELEVENLABS_API_KEY not set on server" });

  const ip = (req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown")
    .toString().split(",")[0].trim();
  if (rateLimited(ip)) return res.status(429).json({ error: "Too many requests, slow down" });

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  const text = String(body.text || "").slice(0, 500);
  const npc = String(body.npc || "").toLowerCase();
  const voices = {
    noor: process.env.VOICE_NOOR, zara: process.env.VOICE_ZARA,
    rayan: process.env.VOICE_RAYAN, bilal: process.env.VOICE_BILAL,
    amina: process.env.VOICE_AMINA
  };
  const voiceId = voices[npc] || process.env.VOICE_DEFAULT;
  if (!text) return res.status(400).json({ error: "text is required" });
  if (!voiceId) return res.status(503).json({ error: "No voice ID set for " + (npc || "default") });

  try {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "xi-api-key": key },
      body: JSON.stringify({ text, model_id: process.env.ELEVENLABS_MODEL || "eleven_multilingual_v2" })
    });
    if (!r.ok) return res.status(502).json({ error: "ElevenLabs HTTP " + r.status });
    const buf = Buffer.from(await r.arrayBuffer());
    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).send(buf);
  } catch (e) {
    return res.status(502).json({ error: "Backend failed: " + e.message });
  }
};
