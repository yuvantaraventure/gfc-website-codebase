#!/usr/bin/env node
/*
 * GFC website server — zero dependencies (Node 18+).
 *   - serves the static site
 *   - admin login (scrypt-hashed password, HttpOnly session cookie)
 *   - content API for blogs, job openings and notices
 *
 * Run:     ADMIN_PASSWORD='choose-a-strong-one' node server.js
 * Reset:   node server.js reset-password 'new-password'
 * Port:    PORT=3000 (default)
 * Data:    ./data/ (admin.json, content.json) — back this folder up, never publish it.
 */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = __dirname;
const DATA = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(ROOT, "data");
const PORT = +process.env.PORT || 3000;
const ADMIN_FILE = path.join(DATA, "admin.json");
const CONTENT_FILE = path.join(DATA, "content.json");
const SESSION_MS = 8 * 60 * 60 * 1000;
const MAX_BODY = 200 * 1024;

fs.mkdirSync(DATA, { recursive: true });

/* ---------- password + admin account ---------- */
const hashPw = (pw, salt) => crypto.scryptSync(pw, salt, 64).toString("hex");
function writeAdmin(user, pw) {
  const salt = crypto.randomBytes(16).toString("hex");
  fs.writeFileSync(ADMIN_FILE, JSON.stringify({ user, salt, hash: hashPw(pw, salt) }), { mode: 0o600 });
}
function loadAdmin() {
  if (!fs.existsSync(ADMIN_FILE)) {
    const user = process.env.ADMIN_USER || "admin";
    let pw = process.env.ADMIN_PASSWORD;
    let generated = false;
    if (!pw) { pw = crypto.randomBytes(9).toString("base64url"); generated = true; }
    if (pw.length < 10) { console.error("ADMIN_PASSWORD must be at least 10 characters."); process.exit(1); }
    writeAdmin(user, pw);
    console.log("\n  Admin account created.\n  Username: " + user + (generated ? "\n  Password: " + pw + "   (shown once — change it after logging in)" : "") + "\n");
  }
  return JSON.parse(fs.readFileSync(ADMIN_FILE, "utf8"));
}
if (process.argv[2] === "reset-password") {
  const pw = process.argv[3];
  if (!pw || pw.length < 10) { console.error("Usage: node server.js reset-password '<at least 10 characters>'"); process.exit(1); }
  const cur = fs.existsSync(ADMIN_FILE) ? JSON.parse(fs.readFileSync(ADMIN_FILE, "utf8")).user : (process.env.ADMIN_USER || "admin");
  writeAdmin(cur, pw);
  console.log("Password updated for user '" + cur + "'.");
  process.exit(0);
}
let ADMIN = loadAdmin();
const pwOk = (pw) => {
  const a = Buffer.from(hashPw(String(pw), ADMIN.salt), "hex"), b = Buffer.from(ADMIN.hash, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};

/* ---------- sessions + login throttling ---------- */
const sessions = new Map(); // token -> expiry
const fails = new Map();    // ip -> {n, until}
const cleanup = () => { const t = Date.now(); for (const [k, v] of sessions) if (v < t) sessions.delete(k); for (const [k, v] of fails) if (v.until < t) fails.delete(k); };
setInterval(cleanup, 10 * 60 * 1000).unref();
const cookies = (req) => Object.fromEntries((req.headers.cookie || "").split(";").map((c) => c.trim().split(/=(.*)/s).slice(0, 2)).filter((x) => x[0]));
const isAdmin = (req) => { const t = cookies(req).gfc_admin; return !!t && (sessions.get(t) || 0) > Date.now(); };
const ipOf = (req) => (req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim();

/* ---------- content store ---------- */
const EMPTY = { blogs: [], jobs: [], notices: [] };
let content = (() => { try { return { ...EMPTY, ...JSON.parse(fs.readFileSync(CONTENT_FILE, "utf8")) }; } catch { return JSON.parse(JSON.stringify(EMPTY)); } })();
const save = () => { const tmp = CONTENT_FILE + ".tmp"; fs.writeFileSync(tmp, JSON.stringify(content, null, 1)); fs.renameSync(tmp, CONTENT_FILE); };

const clean = (v, max) => String(v == null ? "" : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, max);
const url = (v) => { v = clean(v, 500); return /^(https?:\/\/|mailto:)/i.test(v) ? v : ""; };
const email = (v) => { v = clean(v, 120); return /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(v) ? v : ""; };
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const prettyDate = (d) => `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
const slugify = (t) => clean(t, 120).replace(/<[^>]*>/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "post";

/* Convert the editor's plain text into the site's block format:
   blank line = new paragraph, "## " = heading, lines starting "- " = bullet list. */
function bodyToBlocks(text) {
  const out = [];
  String(text).replace(/\r/g, "").split(/\n{2,}/).forEach((chunk) => {
    chunk = chunk.trim(); if (!chunk) return;
    if (/^##\s+/.test(chunk)) { out.push("h:" + chunk.replace(/^##\s+/, "").replace(/\n+/g, " ")); return; }
    const lines = chunk.split("\n");
    if (lines.every((l) => /^[-*]\s+/.test(l.trim()))) { out.push("l:" + lines.map((l) => l.trim().replace(/^[-*]\s+/, "").replace(/\|/g, "/")).join("|")); return; }
    out.push(chunk.replace(/\n/g, " "));
  });
  return out;
}

const SCHEMA = {
  blogs(i, old) {
    const title = clean(i.title, 160), category = clean(i.category, 60), body = clean(i.body, 40000);
    if (!title || !category || !body) return { error: "Title, category and body are required." };
    const date = clean(i.date, 40) || (old && old.date) || prettyDate(new Date());
    if (isNaN(new Date(date))) return { error: "Date is not valid. Use a format like December 10, 2026." };
    const service = Math.max(0, Math.min(10, parseInt(i.service, 10) || 0));
    return { value: { title, category, date, keywords: clean(i.keywords, 200) || category, service, body, status: i.status === "draft" ? "draft" : "published" } };
  },
  jobs(i) {
    const title = clean(i.title, 120), description = clean(i.description, 8000);
    if (!title || !description) return { error: "Job title and description are required." };
    const applyEmail = email(i.applyEmail), applyUrl = url(i.applyUrl);
    if (!applyEmail && !applyUrl) return { error: "Add an apply email or an apply link." };
    return { value: { title, location: clean(i.location, 100), type: clean(i.type, 40) || "Full-time", department: clean(i.department, 80), description, applyEmail, applyUrl, status: i.status === "closed" ? "closed" : "open" } };
  },
  notices(i) {
    const text = clean(i.text, 300);
    if (!text) return { error: "Notice text is required." };
    return { value: { text, link: url(i.link), status: i.status === "hidden" ? "hidden" : "live" } };
  },
};
const PUBLIC_OK = { blogs: (x) => x.status === "published", jobs: (x) => x.status === "open", notices: (x) => x.status === "live" };
const sortNew = (a, b) => (b.createdAt || "").localeCompare(a.createdAt || "");

function publicView(col) {
  return content[col].filter(PUBLIC_OK[col]).sort(sortNew).map((x) => {
    if (col === "blogs") return { slug: x.slug, title: x.title, category: x.category, date: x.date, keywords: x.keywords, service: x.service, blocks: bodyToBlocks(x.body) };
    const { createdAt, updatedAt, ...rest } = x; return rest;
  });
}

/* ---------- http helpers ---------- */
const send = (res, code, obj, extra = {}) => {
  const body = JSON.stringify(obj);
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...extra });
  res.end(body);
};
const readJson = (req) => new Promise((resolve, reject) => {
  if (!/^application\/json/i.test(req.headers["content-type"] || "")) return reject(Object.assign(new Error("Content-Type must be application/json"), { code: 415 }));
  let n = 0; const chunks = [];
  req.on("data", (c) => { n += c.length; if (n > MAX_BODY) { reject(Object.assign(new Error("Request too large"), { code: 413 })); req.destroy(); } else chunks.push(c); });
  req.on("end", () => { try { resolve(JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}")); } catch { reject(Object.assign(new Error("Invalid JSON"), { code: 400 })); } });
  req.on("error", reject);
});
const sameOrigin = (req) => { const o = req.headers.origin; return !o || o.replace(/^https?:\/\//, "") === req.headers.host; };

/* ---------- API ---------- */
async function api(req, res, u) {
  const p = u.pathname, m = req.method;

  const pub = p.match(/^\/api\/(blogs|jobs|notices)$/);
  if (pub && m === "GET") return send(res, 200, publicView(pub[1]), { "Cache-Control": "public, max-age=30" });

  if (p === "/api/login" && m === "POST") {
    if (!sameOrigin(req)) return send(res, 403, { error: "Forbidden" });
    const ip = ipOf(req), f = fails.get(ip);
    if (f && f.n >= 5 && f.until > Date.now()) return send(res, 429, { error: "Too many attempts. Try again in 15 minutes." });
    let b; try { b = await readJson(req); } catch (e) { return send(res, e.code || 400, { error: e.message }); }
    const userOk = crypto.timingSafeEqual(crypto.createHash("sha256").update(String(b.username || "")).digest(), crypto.createHash("sha256").update(ADMIN.user).digest());
    const ok = pwOk(b.password || "") && userOk;
    if (!ok) { fails.set(ip, { n: (f && f.until > Date.now() ? f.n : 0) + 1, until: Date.now() + 15 * 60 * 1000 }); return send(res, 401, { error: "Incorrect username or password." }); }
    fails.delete(ip);
    const t = crypto.randomBytes(32).toString("base64url");
    sessions.set(t, Date.now() + SESSION_MS);
    const secure = req.socket.encrypted || req.headers["x-forwarded-proto"] === "https" ? "; Secure" : "";
    return send(res, 200, { ok: true, user: ADMIN.user }, { "Set-Cookie": `gfc_admin=${t}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_MS / 1000}${secure}` });
  }

  if (!p.startsWith("/api/admin")) return send(res, 404, { error: "Not found" });

  /* everything below needs a logged-in admin */
  if (m === "POST" && p === "/api/admin/logout") {
    sessions.delete(cookies(req).gfc_admin);
    return send(res, 200, { ok: true }, { "Set-Cookie": "gfc_admin=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0" });
  }
  if (!isAdmin(req)) return send(res, 401, { error: "Please log in." });
  if (m !== "GET" && !sameOrigin(req)) return send(res, 403, { error: "Forbidden" });

  if (m === "GET" && p === "/api/admin/me") return send(res, 200, { user: ADMIN.user });

  if (m === "POST" && p === "/api/admin/password") {
    let b; try { b = await readJson(req); } catch (e) { return send(res, e.code || 400, { error: e.message }); }
    if (!pwOk(b.current || "")) return send(res, 400, { error: "Current password is incorrect." });
    const np = String(b.next || "");
    if (np.length < 10) return send(res, 400, { error: "New password must be at least 10 characters." });
    writeAdmin(ADMIN.user, np); ADMIN = JSON.parse(fs.readFileSync(ADMIN_FILE, "utf8"));
    const keep = cookies(req).gfc_admin; for (const k of sessions.keys()) if (k !== keep) sessions.delete(k);
    return send(res, 200, { ok: true });
  }

  const r = p.match(/^\/api\/admin\/(blogs|jobs|notices)(?:\/([\w-]+))?$/);
  if (!r) return send(res, 404, { error: "Not found" });
  const [, col, id] = r;

  if (m === "GET" && !id) return send(res, 200, content[col].slice().sort(sortNew));
  if (m === "GET" && id) { const x = content[col].find((y) => y.id === id); return x ? send(res, 200, x) : send(res, 404, { error: "Not found" }); }

  if (m === "DELETE" && id) {
    const n = content[col].length; content[col] = content[col].filter((y) => y.id !== id);
    if (content[col].length === n) return send(res, 404, { error: "Not found" });
    save(); return send(res, 200, { ok: true });
  }

  if ((m === "POST" && !id) || (m === "PUT" && id)) {
    let b; try { b = await readJson(req); } catch (e) { return send(res, e.code || 400, { error: e.message }); }
    const old = id ? content[col].find((y) => y.id === id) : null;
    if (id && !old) return send(res, 404, { error: "Not found" });
    const v = SCHEMA[col](b, old);
    if (v.error) return send(res, 400, { error: v.error });
    const now = new Date().toISOString();
    if (old) {
      Object.assign(old, v.value, { updatedAt: now });
      if (col === "blogs" && !old.slug) old.slug = slugify(old.title);
      save(); return send(res, 200, old);
    }
    const item = { id: crypto.randomBytes(6).toString("hex"), ...v.value, createdAt: now, updatedAt: now };
    if (col === "blogs") { let s = slugify(item.title), n = 2; const base = s; while (content.blogs.some((x) => x.slug === s)) s = base + "-" + n++; item.slug = s; }
    content[col].push(item); save(); return send(res, 201, item);
  }
  return send(res, 405, { error: "Method not allowed" });
}

/* ---------- static files ---------- */
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml" };
const PUBLIC_TOP = new Set(["index.html", "css", "js", "assets", "articles", "admin", "robots.txt", "sitemap.xml", "favicon.ico"]);

function serveStatic(req, res, u) {
  let rel;
  try { rel = decodeURIComponent(u.pathname); } catch { res.writeHead(400); return res.end(); }
  if (rel.endsWith("/")) rel += "index.html";
  if (rel === "/admin") { res.writeHead(302, { Location: "/admin/" }); return res.end(); }
  const file = path.normalize(path.join(ROOT, rel));
  const top = path.relative(ROOT, file).split(path.sep)[0];
  if (!file.startsWith(ROOT + path.sep) || !PUBLIC_TOP.has(top)) { res.writeHead(404); return res.end("Not found"); }
  fs.stat(file, (e, st) => {
    if (e || !st.isFile()) { res.writeHead(404, { "Content-Type": "text/plain" }); return res.end("Not found"); }
    const ext = path.extname(file).toLowerCase();
    const h = { "Content-Type": TYPES[ext] || "application/octet-stream", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=3600" };
    if (top === "admin") {
      h["X-Frame-Options"] = "DENY"; h["Cache-Control"] = "no-store"; h["X-Robots-Tag"] = "noindex, nofollow";
      h["Content-Security-Policy"] = "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'";
    }
    res.writeHead(200, h);
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(file).pipe(res);
  });
}

http.createServer((req, res) => {
  const u = new URL(req.url, "http://x");
  if (u.pathname.startsWith("/api/")) return api(req, res, u).catch((e) => { console.error(e); send(res, 500, { error: "Server error" }); });
  if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405); return res.end(); }
  serveStatic(req, res, u);
}).listen(PORT, () => console.log(`GFC site running on http://localhost:${PORT}  (admin: /admin/)`));
