const ALLOWED = ["https://islamducoran.fr", "https://www.islamducoran.fr", "https://coranvsfatwa.islamducoran.fr"];
const MODELS = [process.env.CLAUDE_MODEL || "claude-sonnet-5-5", "claude-sonnet-4-6"];
const MAX_SYSTEM = 40000;   // caractères
const MAX_MESSAGES = 10;
const MAX_MSG = 6000;
const RATE = { windowMs: 60000, max: 24 };
const hits = new Map();      // limitation par IP (meilleur effort : par instance chaude)

function limited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter(t => now - t < RATE.windowMs);
  arr.push(now); hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > RATE.max;
}

exports.handler = async function(event) {
  const origin = (event.headers.origin || event.headers.Origin || "");
  const corsHeaders = {
    "Access-Control-Allow-Origin": ALLOWED.includes(origin) ? origin : ALLOWED[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json",
  };
  const fail = (code, msg) => ({ statusCode: code, headers: corsHeaders, body: JSON.stringify({ error: { message: msg } }) });

  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers: corsHeaders, body: "" };
  if (event.httpMethod !== "POST") return fail(405, "Méthode non autorisée");
  if (origin && !ALLOWED.includes(origin)) return fail(403, "Origine non autorisée");

  const ip = (event.headers["x-nf-client-connection-ip"] || event.headers["x-forwarded-for"] || "?").split(",")[0].trim();
  if (limited(ip)) return fail(429, "Trop de questions en peu de temps. Patientez une minute.");

  let body;
  try { body = JSON.parse(event.body); } catch (e) { return fail(400, "Requête invalide"); }

  const system = typeof body.system === "string" ? body.system.slice(0, MAX_SYSTEM) : "";
  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-MAX_MESSAGES)
    .map(m => ({ role: m.role, content: m.content.slice(0, MAX_MSG) }));
  if (!messages.length || messages[0].role !== "user") return fail(400, "Conversation invalide");

  const reqTok = parseInt(body.max_tokens, 10);
  const maxTokens = reqTok ? Math.max(300, Math.min(1800, reqTok)) : 2500;
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return fail(500, "Service non configuré");

  // Le prompt de base (stable) est mis en cache ; les sources propres à la question suivent.
  const cut = system.indexOf("## SOURCES VÉRIFIÉES POUR CETTE QUESTION");
  const sysBlocks = cut > 0
    ? [{ type: "text", text: system.slice(0, cut), cache_control: { type: "ephemeral" } }, { type: "text", text: system.slice(cut) }]
    : [{ type: "text", text: system }];

  for (const model of MODELS) {
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01" },
        body: JSON.stringify({ model, max_tokens: maxTokens, system: sysBlocks, messages }),
      });
      const data = await r.json();
      const modelErr = r.status === 404 || (r.status === 400 && /model/i.test(JSON.stringify(data.error || "")));
      if (modelErr && model !== MODELS[MODELS.length - 1]) continue;
      return { statusCode: r.status, headers: corsHeaders, body: JSON.stringify(data) };
    } catch (err) {
      if (model === MODELS[MODELS.length - 1]) return fail(502, "Service momentanément indisponible");
    }
  }
  return fail(502, "Service momentanément indisponible");
};
