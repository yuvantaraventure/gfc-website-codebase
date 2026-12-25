"use strict";
const $app = document.getElementById("app");
const SERVICES = S.map(s => s[1]);

const FORMS = {
  blogs: { label: "Blogs", single: "blog post", list: x => [x.title, `${x.category} · ${x.date}`, x.status === "published", x.status], fields: [
    ["title","Title","text"],["category","Category","text","e.g. Trade Remedies, Taxation"],
    ["body","Article body","textarea big","Separate paragraphs with a blank line. Start a line with ## for a heading. Start lines with - for bullet points."],
    ["service","Related service","select",SERVICES],["keywords","Keywords","text","Comma separated, helps search engines"],
    ["date","Date","text","Optional — leave blank for today. Format: December 10, 2026"],["status","Status","select",[["published","Published"],["draft","Draft (hidden)"]]]]},
  services: { label: "Services", single: "service", list: x => [x.name, (x.base != null ? "Edited original" : "New service") + " · " + x.category, x.status === "published", x.status], fields: [
    ["name","Service name","text"],["category","Category","select",C.slice(1)],["summary","Short description","text","One line shown on the service cards (max 160 characters)"],
    ["image","Image","select",Object.keys(I).map(k => [k, k])],["points","What is included","textarea","One item per line (up to 10)"],
    ["body","Full page content","textarea big","Optional. Blank line = new paragraph. Start a line with ## for a card heading and - for bullets. Leave empty to use the standard page."],
    ["status","Status","select",[["published","Published"],["hidden","Hidden (new service not shown / original restored)"]]]]},
  jobs: { label: "Hiring", single: "job opening", list: x => [x.title, [x.type, x.location, x.department].filter(Boolean).join(" · "), x.status === "open", x.status], fields: [
    ["title","Job title","text"],["type","Type","select",["Full-time","Part-time","Internship","Contract"]],
    ["location","Location","text","e.g. Patna / Remote"],["department","Department","text"],
    ["description","Description","textarea big","Type or paste here. Select text, then use the buttons for bold, headings, bullets and links."],
    ["applyEmail","Apply email","text","Applicants click Apply and email this address"],["applyUrl","Or apply link","text","Optional https:// link instead of email"],
    ["status","Status","select",[["open","Open"],["closed","Closed (hidden)"]]]]},
  notices: { label: "Notices", single: "notice", list: x => [x.text, x.link || "", x.status === "live", x.status], fields: [
    ["text","Notice text","text","Shown as a bar at the top of the website (max 300 characters)"],["link","Link","text","Optional https:// link"],
    ["status","Status","select",[["live","Live"],["hidden","Hidden"]]]]},
};

const el = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === "class") e.className = v; else if (k.startsWith("on")) e[k] = v; else if (v !== false && v != null) e.setAttribute(k, v); } kids.flat().forEach(c => e.append(c)); return e; };
/* ---------- GitHub storage: content/<collection>.json inside your repo ---------- */
let cfg = null; try { cfg = JSON.parse(sessionStorage.getItem("gfc_gh") || "null"); } catch {}
const b64e = s => btoa(unescape(encodeURIComponent(s)));
const b64d = s => decodeURIComponent(escape(atob(String(s).replace(/\n/g, ""))));
async function gh(path, method = "GET", body) {
  const r = await fetch("https://api.github.com/repos/" + cfg.repo + path, { method, headers: { Authorization: "Bearer " + cfg.token, Accept: "application/vnd.github+json", "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(r.status === 401 ? "GitHub rejected the token." : (j.message || "GitHub error " + r.status)); e.status = r.status; throw e; }
  return j;
}
async function readCol(col) {
  try { const j = await gh(`/contents/content/${col}.json?ref=${encodeURIComponent(cfg.branch)}`); return { sha: j.sha, items: JSON.parse(b64d(j.content) || "[]") }; }
  catch (e) { if (e.status === 404) return { sha: null, items: [] }; throw e; }
}
async function mutate(col, fn, msg) {
  for (let t = 0; t < 3; t++) {
    const { sha, items } = await readCol(col), out = fn(items);
    try { await gh(`/contents/content/${col}.json`, "PUT", { message: msg, content: b64e(JSON.stringify(items, null, 1)), branch: cfg.branch, ...(sha ? { sha } : {}) }); return out; }
    catch (e) { if (e.status !== 409 && e.status !== 422) throw e; }
  }
  throw new Error("Could not save because the file changed at the same time. Try again.");
}

const clean = (v, max) => String(v == null ? "" : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, max);
const urlOk = v => { v = clean(v, 500); return /^(https?:\/\/|mailto:)/i.test(v) ? v : ""; };
const emailOk = v => { v = clean(v, 120); return /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(v) ? v : ""; };
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const prettyDate = d => `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
const slugify = t => clean(t, 120).replace(/<[^>]*>/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "post";
const SCHEMA = {
  blogs(i, old) {
    const title = clean(i.title, 160), category = clean(i.category, 60), body = clean(i.body, 40000);
    if (!title || !category || !body) return { error: "Title, category and body are required." };
    const date = clean(i.date, 40) || (old && old.date) || prettyDate(new Date());
    if (isNaN(new Date(date))) return { error: "Date is not valid. Use a format like December 10, 2026." };
    return { value: { title, category, date, keywords: clean(i.keywords, 200) || category, service: Math.max(0, Math.min(SERVICES.length - 1, parseInt(i.service, 10) || 0)), body, status: i.status === "draft" ? "draft" : "published" } };
  },
  services(i, old) {
    const name = clean(i.name, 80), summary = clean(i.summary, 160);
    if (!name || !summary) return { error: "Service name and short description are required." };
    const points = String(i.points || "").split("\n").map(x => clean(x, 120)).filter(Boolean).slice(0, 10);
    if (!points.length) return { error: "Add at least one line under What is included." };
    const b = i.base === "" || i.base == null ? (old && old.base != null ? old.base : null) : +i.base;
    return { value: { name, summary, points, category: C.slice(1).includes(i.category) ? i.category : C[1], image: I[i.image] ? i.image : "cfo", body: clean(i.body, 20000), base: Number.isInteger(b) && b >= 0 && b < S.length ? b : null, status: i.status === "hidden" ? "hidden" : "published" } };
  },
  jobs(i) {
    const title = clean(i.title, 120), description = clean(i.description, 30000);
    if (!title || !description) return { error: "Job title and description are required." };
    const applyEmail = emailOk(i.applyEmail), applyUrl = urlOk(i.applyUrl);
    if (!applyEmail && !applyUrl) return { error: "Add an apply email or an apply link." };
    return { value: { title, location: clean(i.location, 100), type: clean(i.type, 40) || "Full-time", department: clean(i.department, 80), description, applyEmail, applyUrl, status: i.status === "closed" ? "closed" : "open" } };
  },
  notices(i) {
    const text = clean(i.text, 300);
    if (!text) return { error: "Notice text is required." };
    return { value: { text, link: urlOk(i.link), status: i.status === "hidden" ? "hidden" : "live" } };
  },
};
/* same call shape the screens use: /api/admin/<collection>[/<id>] */
async function api(path, method = "GET", body) {
  if (!cfg) { const e = new Error("Please log in."); e.status = 401; throw e; }
  const [, col, id] = path.match(/^\/api\/admin\/(blogs|services|jobs|notices)(?:\/(\w+))?$/);
  if (method === "GET") { const all = (await readCol(col)).items; if (col === "services") syncServices(all); return all.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || "")); }
  if (method === "DELETE") return mutate(col, items => { const n = items.length; items.splice(0, n, ...items.filter(x => x.id !== id)); if (items.length === n) throw new Error("Not found"); }, `Admin: delete ${col} item`);
  const now = new Date().toISOString();
  return mutate(col, items => {
    const old = id ? items.find(x => x.id === id) : null;
    if (id && !old) throw new Error("Not found");
    const v = SCHEMA[col](body, old); if (v.error) throw new Error(v.error);
    if (old) { Object.assign(old, v.value, { updatedAt: now }); return old; }
    const it = { id: Array.from(crypto.getRandomValues(new Uint8Array(6)), x => x.toString(16).padStart(2, "0")).join(""), ...v.value, createdAt: now, updatedAt: now };
    if (col === "blogs") { let s = slugify(it.title), n = 2; const base = s; while (items.some(x => x.slug === s)) s = base + "-" + n++; it.slug = s; }
    items.push(it); return it;
  }, `Admin: ${id ? "edit" : "add"} ${col} item`);
}
async function syncServices(items) { items = items || (await readCol("services")).items; SERVICES.splice(0, SERVICES.length, ...gfcEffective(items).rows.map(r => r[1])); }
const flash = (box, text, ok) => { box.replaceChildren(el("div", { class: "msg " + (ok ? "ok" : "err") }, text)); };

/* ---------- password vault: the GitHub token is stored encrypted with your admin password ---------- */
const TE = new TextEncoder(), TD = new TextDecoder();
const toB64 = u => btoa(String.fromCharCode(...new Uint8Array(u))), fromB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function vkey(pw, salt) { const k = await crypto.subtle.importKey("raw", TE.encode(pw), "PBKDF2", false, ["deriveKey"]); return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: 310000, hash: "SHA-256" }, k, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]); }
async function seal(pw, obj) { const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)); const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await vkey(pw, salt), TE.encode(JSON.stringify(obj))); return JSON.stringify({ s: toB64(salt), i: toB64(iv), c: toB64(ct) }); }
async function unseal(pw, blob) { const o = JSON.parse(blob); return JSON.parse(TD.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: fromB64(o.i) }, await vkey(pw, fromB64(o.s)), fromB64(o.c)))); }
let VAULT = "gfc_vault";
let tries = 0;

/* ---------- login: fixed username and password from config.js ---------- */
const A = window.GFC_ADMIN || {};
let PW = "";
async function checkCreds(u, p) {
  u = u.trim().toLowerCase();
  const acc = [A, ...(A.more || [])].find(x => x.user === u) || A;
  const k = await crypto.subtle.importKey("raw", TE.encode(p), "PBKDF2", false, ["deriveBits"]);
  const got = new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", salt: fromB64(acc.salt), iterations: A.iter, hash: "SHA-256" }, k, 256)), want = fromB64(acc.hash);
  let d = got.length ^ want.length; for (let i = 0; i < want.length; i++) d |= got[i] ^ want[i];
  return d === 0 && u === acc.user;
}
function showLogin(note) {
  PW = ""; cfg = null;
  const msg = el("div"); if (note) flash(msg, note, false);
  const us = el("input", { id: "us", autocomplete: "username", required: true }), pw = el("input", { id: "pw", type: "password", autocomplete: "current-password", required: true });
  const form = el("form", {}, el("label", { for: "us" }, "Username"), us, el("label", { for: "pw" }, "Password"), pw, msg, el("div", { class: "bar" }, el("button", { type: "submit" }, "Log in")));
  form.onsubmit = async e => {
    e.preventDefault(); const btn = form.querySelector("button"); btn.disabled = true;
    if (tries) await new Promise(r => setTimeout(r, Math.min(tries, 6) * 1000));
    if (!A.hash || !(await checkCreds(us.value, pw.value))) { tries++; btn.disabled = false; return flash(msg, "Incorrect username or password.", false); }
    tries = 0; PW = pw.value; const who = us.value.trim().toLowerCase(); VAULT = who === A.user ? "gfc_vault" : "gfc_vault_" + who; const v = localStorage.getItem(VAULT);
    if (!v) return setupView();
    try { cfg = await unseal(PW, v); await gh(""); sessionStorage.setItem("gfc_gh", JSON.stringify(cfg)); start(); }
    catch (err) { cfg = null; setupView(err.status === 401 ? "The saved GitHub token has expired or was revoked. Add a new one." : err.name === "OperationError" || err instanceof SyntaxError ? "The saved GitHub connection was made with an older password. Connect again." : err.message); }
  };
  $app.replaceChildren(el("div", { class: "card login" }, el("h2", { style: "margin-top:0;color:#12304c" }, "GFC Admin"), el("p", { class: "hint", style: "margin:-6px 0 4px" }, "Manage blogs, services, hiring and notices."), form)); us.focus();
}

function setupView(note) {
  if (!PW) return showLogin();
  const msg = el("div"); if (note) flash(msg, note, false);
  const repo = el("input", { id: "r", placeholder: "owner/repository", value: A.repo || localStorage.getItem("gfc_repo") || "", required: true }), br = el("input", { id: "br", value: A.branch || localStorage.getItem("gfc_branch") || "main", required: true }), tk = el("input", { id: "tk", type: "password", autocomplete: "off", required: true });
  const form = el("form", {}, el("p", { class: "hint", style: "margin-top:0" }, "One-time connection on this browser. Publishing needs a GitHub token; the login only opens this panel."),
    el("label", { for: "r" }, "GitHub repository"), repo, el("label", { for: "br" }, "Branch ", el("small", {}, "(the one GitHub Pages publishes)")), br,
    el("label", { for: "tk" }, "GitHub access token"), tk, el("p", { class: "hint" }, "Fine-grained token for this repository only, with Contents: Read and write."), msg, el("div", { class: "bar" }, el("button", { type: "submit" }, "Connect and continue")));
  form.onsubmit = async e => {
    e.preventDefault(); const r = repo.value.trim().replace(/^https?:\/\/github\.com\//, "").replace(/\.git$/, "").replace(/\/$/, "");
    if (!/^[\w.-]+\/[\w.-]+$/.test(r)) return flash(msg, "Enter the repository as owner/name.", false);
    cfg = { repo: r, branch: br.value.trim() || "main", token: tk.value.trim() };
    try {
      const j = await gh(""); if (j.permissions && !j.permissions.push) throw new Error("This token can read the repository but cannot write to it.");
      await gh("/branches/" + encodeURIComponent(cfg.branch));
      localStorage.setItem(VAULT, await seal(PW, cfg)); localStorage.setItem("gfc_repo", cfg.repo); localStorage.setItem("gfc_branch", cfg.branch);
      sessionStorage.setItem("gfc_gh", JSON.stringify(cfg)); start();
    } catch (err) { cfg = null; flash(msg, err.status === 404 ? "Repository or branch not found, or the token has no access to it." : err.message, false); }
  };
  $app.replaceChildren(el("div", { class: "card login", style: "max-width:440px" }, el("h2", { style: "margin-top:0;color:#12304c" }, "Connect GitHub"), form)); repo.focus();
}

/* ---------- dashboard ---------- */
let tab = "blogs", me = "";
async function start() {
  if (!cfg) return showLogin(); me = cfg.repo;
  await syncServices().catch(() => {}); render();
}
function render() {
  const out = el("button", { class: "sec sm", onclick: () => { sessionStorage.removeItem("gfc_gh"); cfg = null; showLogin(); } }, "Log out");
  const head = el("header", {}, el("b", {}, "GFC Admin"), el("span", {}, me), el("a", { class: "btn sec sm", href: "../../", target: "_blank", rel: "noopener" }, "View site"), out);
  const tabs = el("div", { class: "tabs" }, [...Object.keys(FORMS), "account"].map(k => el("button", { class: k === tab ? "on" : "", onclick: () => { tab = k; render(); } }, k === "account" ? "Account" : FORMS[k].label)));
  const body = el("div");
  $app.replaceChildren(head, el("main", {}, tabs, body));
  tab === "account" ? accountView(body) : listView(body);
}

async function listView(body) {
  const cfg = FORMS[tab], col = tab, msg = el("div"), list = el("div", { class: "card" }, "Loading…"), q = el("input", { placeholder: "Search…", "aria-label": "Search", style: "max-width:240px;margin-left:auto" });
  body.append(el("div", { class: "bar", style: "margin:0 0 14px" }, el("button", { onclick: () => formView(body, col, null) }, "+ New " + cfg.single), q), msg);
  try {
    const items = await api("/api/admin/" + col);
    if (col === "services") body.append(el("div", { class: "card" }, el("h3", { style: "margin-top:0" }, "Original services"), el("p", { class: "hint", style: "margin:0 0 6px" }, "Edit the text, image or list of any original service. Deleting your edit restores the original."),
      ...S.map((s, i) => { const o = items.find(x => x.base === i); return el("div", { class: "item" }, el("div", { class: "t" }, el("b", {}, s[1]), el("small", {}, o ? "Edited" : "Original")), el("button", { class: "sec sm", onclick: () => formView(body, "services", o || null, o ? null : { base: i, name: s[1], category: s[0], summary: s[2], image: s[3], points: s[4], status: "published" }) }, "Edit")); }).filter(Boolean)));
    body.append(list);
    const row = x => {
      const [t, sub, on, st] = cfg.list(x);
      return el("div", { class: "item" }, el("div", { class: "t" }, el("b", {}, t), el("small", {}, sub)), el("span", { class: "tag" + (on ? "" : " off") }, st),
        col === "blogs" && on ? el("a", { class: "btn sec sm", href: "../../#blog-" + (x.slug || x.id), target: "_blank", rel: "noopener" }, "View") : "",
        el("button", { class: "sec sm", onclick: () => formView(body, col, x) }, "Edit"),
        el("button", { class: "dng sm", onclick: async () => { if (!confirm("Delete this " + cfg.single + "? This cannot be undone.")) return; try { await api(`/api/admin/${col}/${x.id}`, "DELETE"); render(); } catch (e) { flash(msg, e.message, false); } } }, "Delete"));
    };
    const paint = () => { const s = q.value.toLowerCase(), L = items.filter(x => cfg.list(x).slice(0, 2).join(" ").toLowerCase().includes(s)); list.replaceChildren(...(L.length ? L.map(row) : [s ? "No matches." : "Nothing here yet."])); };
    q.oninput = paint; paint();
  } catch (e) { if (e.status === 401) return showLogin("Session expired. Please log in again."); list.replaceChildren(e.message); body.append(list); }
}

function formView(body, col, item, pre) {
  const cfg = FORMS[col], src = item || pre || {}, msg = el("div"), inputs = {};
  const card = el("div", { class: "card" }, el("h3", { style: "margin-top:0" }, (item ? "Edit " : "New ") + cfg.single));
  cfg.fields.forEach(([key, label, kind, extra]) => {
    let inp;
    if (kind === "select") { inp = el("select", { id: "f_" + key }, extra.map((o, i) => Array.isArray(o) ? el("option", { value: o[0] }, o[1]) : el("option", { value: extra === SERVICES ? String(i) : o }, o)).filter(Boolean)); }
    else if (col === "jobs" && key === "description") inp = GFCRich.editor();
    else if (kind.startsWith("textarea")) inp = el("textarea", { id: "f_" + key, class: kind.includes("big") ? "big" : "" });
    else inp = el("input", { id: "f_" + key, type: "text" });
    const v = src[key]; inp.value = v != null ? (Array.isArray(v) ? v.join("\n") : v) : (kind === "select" ? inp.value : "");
    inputs[key] = inp;
    card.append(el("label", { for: "f_" + key }, label), inp);
    if (extra && kind !== "select") card.append(el("p", { class: "hint" }, extra));
  });
  const save = el("button", { onclick: async () => {
    const data = {}; for (const k in inputs) data[k] = inputs[k].value;
    if (src.base != null) data.base = src.base;
    save.disabled = true;
    try { await api(`/api/admin/${col}${item ? "/" + item.id : ""}`, item ? "PUT" : "POST", data); render(); }
    catch (e) { save.disabled = false; if (e.status === 401) return showLogin("Session expired. Please log in again."); flash(msg, e.message, false); }
  } }, item ? "Save changes" : "Publish");
  card.append(msg, el("div", { class: "bar" }, save, el("button", { class: "sec", onclick: render }, "Cancel")));
  body.replaceChildren(card);
  window.scrollTo(0, 0);
}

function accountView(body) {
  const off = el("button", { class: "dng sm", onclick: () => { if (!confirm("Remove the saved GitHub connection from this browser?")) return; localStorage.removeItem(VAULT); sessionStorage.removeItem("gfc_gh"); cfg = null; showLogin(); } }, "Disconnect GitHub on this browser");
  off.hidden = !!gfcDoc("jobs");
  body.append(el("div", { class: "card" }, el("h3", { style: "margin-top:0" }, "Connected repository"), el("p", {}, cfg.repo + " (branch " + cfg.branch + ")"),
    el("p", { class: "hint" }, "Every save is a commit to this repository. GitHub Pages usually shows the change within a minute or two."), el("div", { class: "bar" }, off)),
    el("div", { class: "card" }, el("h3", { style: "margin-top:0" }, "Admin login"), el("p", { class: "hint", style: "margin:0" }, "The username and password are fixed in admin/ronqvqm3115r/config.js. See the README section \"Changing the admin password\".")));
}
start();
