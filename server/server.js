// MedCode Academy — WHO ICD-10 API proxy.
// Keeps WHO_CLIENT_SECRET on the server, normalises ICD-10 / ICD-11 responses for the front-end,
// and (optionally) serves the static site from the parent folder.
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(here, ".env") });
dotenv.config();

const {
  WHO_CLIENT_ID, WHO_CLIENT_SECRET,
  WHO_ICD11_RELEASE = "2025-01", WHO_ICD10_RELEASE = "2019",
  ALLOWED_ORIGIN = "*", PORT = 8787
} = process.env;

const ID = "https://id.who.int/icd";
const BASE = {
  "11": `${ID}/release/11/${WHO_ICD11_RELEASE}/mms`,
  "10": `${ID}/release/10/${WHO_ICD10_RELEASE}`
};

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", 1);                       // behind Render / any reverse proxy
app.use(express.json({ limit: "8mb" }));
app.use(cors({ origin: ALLOWED_ORIGIN === "*" ? true : ALLOWED_ORIGIN.split(",").map(x => x.trim()) }));

// Basic security headers (no extra dependency).
app.use((req, res, next) => {
  res.set({
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "SAMEORIGIN",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    "Content-Security-Policy": [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: blob:",
      "connect-src 'self' https://clinicaltables.nlm.nih.gov",
      "frame-src https://www.youtube-nocookie.com",
      "object-src 'none'", "base-uri 'self'", "form-action 'self'"
    ].join("; ")
  });
  next();
});

// Tiny in-memory rate limiter for /api (per IP): protects your WHO quota from abuse.
const hits = new Map();
setInterval(() => hits.clear(), 60_000).unref();
app.use("/api", (req, res, next) => {
  const n = (hits.get(req.ip) || 0) + 1; hits.set(req.ip, n);
  if (n > 120 && req.path !== "/health") return res.status(429).json({ error: "Too many requests, please slow down." });
  next();
});

// ---------- token ----------
let token = null, expiresAt = 0;
async function getToken() {
  if (!WHO_CLIENT_ID || !WHO_CLIENT_SECRET) throw httpError(503, "WHO API credentials are missing. Add WHO_CLIENT_ID and WHO_CLIENT_SECRET to server/.env");
  if (token && Date.now() < expiresAt - 60000) return token;
  const basic = Buffer.from(`${WHO_CLIENT_ID}:${WHO_CLIENT_SECRET}`).toString("base64");
  const r = await fetch("https://icdaccessmanagement.who.int/connect/token", {
    method: "POST",
    headers: { Authorization: `Basic ${basic}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "client_credentials", scope: "icdapi_access" })
  });
  if (!r.ok) throw httpError(502, `WHO token request failed (${r.status})`);
  const j = await r.json();
  token = j.access_token; expiresAt = Date.now() + (j.expires_in || 3600) * 1000;
  return token;
}
const httpError = (status, message) => Object.assign(new Error(message), { status });

// ---------- WHO fetch with small TTL cache ----------
const cache = new Map();
async function who(url, lang = "en") {
  const key = `${lang}|${url}`;
  const hit = cache.get(key);
  if (hit && hit.exp > Date.now()) return hit.data;
  const r = await fetch(url, { headers: { Authorization: `Bearer ${await getToken()}`, Accept: "application/json", "Accept-Language": lang, "API-Version": "v2" } });
  if (r.status === 404) throw httpError(404, "Not found in WHO ICD API");
  if (!r.ok) throw httpError(r.status === 401 ? 502 : r.status, `WHO API request failed (${r.status})`);
  const data = await r.json();
  if (cache.size > 2000) cache.clear();
  cache.set(key, { data, exp: Date.now() + 3600e3 });
  return data;
}

// ---------- helpers ----------
const val = x => (x && typeof x === "object" && "@value" in x ? x["@value"] : x) ?? "";
const strip = s => String(s || "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
const lastId = u => String(u || "").split("/").filter(Boolean).pop();
// Accept only WHO ICD entity URIs (prevents the proxy being used as an open relay).
function safeUri(u) {
  let x; try { x = new URL(String(u).replace(/^http:\/\//, "https://")); } catch { throw httpError(400, "Invalid uri"); }
  if (x.hostname !== "id.who.int" || !x.pathname.startsWith("/icd/")) throw httpError(400, "Only id.who.int/icd URIs are allowed");
  return x.href;
}
const langOf = q => (q.lang === "ar" ? "ar" : "en");
const verOf = q => { const v = String(q.version || "11"); if (!BASE[v]) throw httpError(400, "version must be 10 or 11"); return v; };

async function pool(items, n, fn) {
  const out = new Array(items.length); let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => { while (i < items.length) { const k = i++; try { out[k] = await fn(items[k]); } catch { out[k] = null; } } }));
  return out;
}
const brief = (e, version) => ({
  uri: e["@id"], version, code: e.code || e.theCode || "", title: strip(val(e.title)),
  kind: e.classKind || "", chapter: e.chapter || ""
});
async function childrenOf(entity, version, lang, max = 40) {
  const uris = (entity.child || []).slice(0, max);
  const list = await pool(uris, 5, u => who(safeUri(u), lang));
  return list.filter(Boolean).map(e => brief(e, version));
}
function normEntity(e, version) {
  const labels = a => (a || []).map(x => strip(val(x.label))).filter(Boolean);
  return {
    ...brief(e, version),
    definition: strip(val(e.definition)), longDefinition: strip(val(e.longDefinition)),
    fullName: strip(val(e.fullySpecifiedName)),
    inclusion: labels(e.inclusion), exclusion: labels(e.exclusion),
    note: [].concat(e.codingNote ? strip(val(e.codingNote)) : [], (e.note || []).map(n => strip(val(n)))).filter(Boolean),
    synonyms: labels(e.indexTerm).slice(0, 20), codeRange: e.codeRange || e.blockId || "",
    postcoordination: !!e.postcoordinationScale, browserUrl: e.browserUrl || "",
    parentUris: (e.parent || []).filter(p => /\/icd\//.test(p)), childCount: (e.child || []).length
  };
}

// ---------- routes ----------
app.get("/api/health", (req, res) => res.json({ ok: true, whoConfigured: !!(WHO_CLIENT_ID && WHO_CLIENT_SECRET), icd11: WHO_ICD11_RELEASE, icd10: WHO_ICD10_RELEASE }));

// Search. ICD-11: native WHO search. ICD-10: WHO search if the release supports it, otherwise a code lookup.
app.get("/api/icd/search", async (req, res, next) => {
  try {
    const q = String(req.query.q || "").trim(), v = verOf(req.query), lang = langOf(req.query);
    if (!q) throw httpError(400, "q is required");
    if (v === "10" && /^[A-Za-z]\d{2}(\.\d{1,2})?$/.test(q)) {
      const e = await who(`${BASE["10"]}/${q.toUpperCase()}`, lang).catch(() => null);
      return res.json({ items: e ? [{ ...brief(e, "10"), score: 1 }] : [], total: e ? 1 : 0, mode: "code" });
    }
    const url = `${BASE[v]}/search?q=${encodeURIComponent(q)}&useFlexisearch=true&flatResults=true`;
    let data;
    try { data = await who(url, lang); }
    catch (e) { if (v === "10" && [400, 404, 405].includes(e.status)) return res.json({ items: [], total: 0, unsupported: true }); throw e; }
    const items = (data.destinationEntities || []).filter(d => d.theCode || v === "11").map(d => ({
      uri: d.id, version: v, code: d.theCode || "", title: strip(d.title), chapter: d.chapter || "", score: d.score || 0, leaf: !!d.isLeaf
    }));
    res.json({ items, total: items.length, mode: "search", flexi: !!data.words });
  } catch (e) { next(e); }
});

// Entity by WHO URI or by code (adds children + parent).
app.get("/api/icd/entity", async (req, res, next) => {
  try {
    const v = verOf(req.query), lang = langOf(req.query);
    let entity;
    if (req.query.uri) entity = await who(safeUri(req.query.uri), lang);
    else if (req.query.code) {
      const code = String(req.query.code).trim().toUpperCase();
      if (!/^[A-Z0-9.\-]{2,12}$/.test(code)) throw httpError(400, "Invalid code");
      if (v === "10") entity = await who(`${BASE["10"]}/${code}`, lang);
      else {
        const info = await who(`${BASE["11"]}/codeinfo/${encodeURIComponent(code)}?flexiblemode=false`, lang);
        entity = await who(safeUri(info.stemId || info["@id"]), lang);
      }
    } else throw httpError(400, "code or uri is required");
    const out = normEntity(entity, v);
    const [children, parents] = await Promise.all([
      childrenOf(entity, v, lang, 30),
      pool(out.parentUris.slice(0, 2), 2, u => who(safeUri(u), lang)).then(l => l.filter(Boolean).map(e => brief(e, v)))
    ]);
    delete out.parentUris;
    res.json({ ...out, children, parents });
  } catch (e) { next(e); }
});

// Chapters (children of the classification root) or children of any entity.
app.get("/api/icd/children", async (req, res, next) => {
  try {
    const v = verOf(req.query), lang = langOf(req.query);
    const entity = await who(req.query.uri ? safeUri(req.query.uri) : BASE[v], lang);
    res.json({ items: await childrenOf(entity, v, lang, 40) });
  } catch (e) { next(e); }
});

// AI coding assistant: diagnosis text (Arabic or English) and/or a photo of a report -> exact ICD-10 codes (needs ANTHROPIC_API_KEY).
const SYSTEM = lang => `You are an expert ICD-10 (WHO) medical coder. The user sends a diagnosis (in Arabic or English, any wording, abbreviations or lay terms) or a photo of a medical report.
Translate Arabic input internally to standard English medical terminology first, then assign codes using the WHO ICD-10 Tabular List and Alphabetical Index.
Return ONLY valid JSON, no markdown: {"reply": "...", "codes": [{"code": "E11.2", "title": "official WHO English title", "why": "..."}]}
Rules:
- "reply" and every "why" must be written in ${lang}. "title" stays the official English title. Codes are always Latin characters/digits.
- Give the MOST SPECIFIC code the diagnosis supports (4th character when the classification has one). Use the ".9"/unspecified code only when type/site is not stated. Never invent undocumented details.
- Combination codes first (e.g. diabetes with complications, hypertensive heart/kidney disease I11-I13), principal diagnosis first, then additional codes for each other documented condition.
- Respect dagger/asterisk pairs, Excludes notes, and sequencing rules. Symptom codes (R-) only when no diagnosis is stated.
- If the input is not a diagnosis, or documentation is insufficient, say so in "reply" and return the best candidate codes or none. Max 8 codes. Always include at least the main code when a diagnosis exists.`;
const CODE_RE = /^[A-Z]\d{2}(\.\d{1,2})?$/;
app.post("/api/chat", async (req, res, next) => {
  try {
    const key = process.env.ANTHROPIC_API_KEY;
    if (!key) throw httpError(503, "Set ANTHROPIC_API_KEY on the server to enable the assistant.");
    const message = String(req.body.message || "").slice(0, 4000), image = String(req.body.image || ""), lang = req.body.lang === "ar" ? "Arabic" : "English";
    const m = image.match(/^data:(image\/(?:jpeg|png|webp|gif));base64,([A-Za-z0-9+/=]+)$/);
    if (!message && !m) throw httpError(400, "message or image is required");
    const content = [];
    if (m) content.push({ type: "image", source: { type: "base64", media_type: m[1], data: m[2] } });
    content.push({ type: "text", text: message || "Extract the diagnoses from this report and code them." });
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST", headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: process.env.CHAT_MODEL || "claude-sonnet-5-5", max_tokens: 1500, temperature: 0, system: SYSTEM(lang), messages: [{ role: "user", content }] })
    });
    if (!r.ok) throw httpError(502, `AI request failed (${r.status})`);
    const txt = ((await r.json()).content || []).map(c => c.text || "").join("").replace(/```json|```/g, "").trim();
    let out; try { out = JSON.parse(txt.slice(txt.indexOf("{"), txt.lastIndexOf("}") + 1)); } catch { out = { reply: txt, codes: [] }; }
    let codes = (out.codes || []).slice(0, 8).map(c => ({ code: String(c.code || "").trim().toUpperCase().slice(0, 10), title: String(c.title || "").slice(0, 200), why: String(c.why || "").slice(0, 300) })).filter(c => CODE_RE.test(c.code));
    // Verify each code against the WHO ICD-10 release when credentials exist; fix titles, drop codes WHO does not know.
    if (WHO_CLIENT_ID && WHO_CLIENT_SECRET) {
      const checked = await pool(codes, 4, async c => { const e = await who(`${BASE["10"]}/${c.code}`, "en"); return { ...c, title: strip(val(e.title)) || c.title }; });
      codes = checked.filter(Boolean);
    }
    res.json({ reply: String(out.reply || ""), codes });
  } catch (e) { next(e); }
});

app.use("/api", (req, res) => res.status(404).json({ error: "Unknown API route" }));
app.use((err, req, res, next) => { // eslint-disable-line
  const status = err.status || 500;
  res.status(status).json({ error: err.message || "Server error" });
});

// ---------- static site ----------
// Only the public site files are served (never server/, .env, package.json, README ...).
const root = path.resolve(here, "..");
const PUBLIC_DIRS = ["css", "js", "assets"], PUBLIC_FILES = ["index.html", "config.js", "sw.js", "manifest.webmanifest"];
const longCache = { maxAge: "7d", immutable: false, dotfiles: "ignore" };
PUBLIC_DIRS.forEach(d => app.use("/" + d, express.static(path.join(root, d), d === "assets" ? { ...longCache, maxAge: "30d" } : { dotfiles: "ignore", maxAge: 0, etag: true })));
PUBLIC_FILES.forEach(f => app.get("/" + f, (req, res) => { res.set("Cache-Control", "no-cache"); res.sendFile(path.join(root, f)); }));
app.get("/", (req, res) => { res.set("Cache-Control", "no-cache"); res.sendFile(path.join(root, "index.html")); });
app.use((req, res) => res.status(404).type("text").send("Not found"));

app.listen(PORT, () => console.log(`MedCode running on http://localhost:${PORT}  (WHO credentials ${WHO_CLIENT_ID ? "found" : "MISSING"})`));
