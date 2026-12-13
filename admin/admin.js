"use strict";
const $app = document.getElementById("app");
const SERVICES = ["Trade Remedies & Defence","Corporate & Regulatory Compliance","Finance & Accounting Outsourcing","Taxation & Compliance","CPA Firm Outsourcing","Assurance & Forensic","CFO & Business Advisory","AI & Automation","Digital Marketing & Websites","Recruitment & Talent","Training & Development"];

const FORMS = {
  blogs: { label: "Blogs", single: "blog post", list: x => [x.title, `${x.category} · ${x.date}`, x.status === "published", x.status], fields: [
    ["title","Title","text"],["category","Category","text","e.g. Trade Remedies, Taxation"],
    ["body","Article body","textarea big","Separate paragraphs with a blank line. Start a line with ## for a heading. Start lines with - for bullet points."],
    ["service","Related service","select",SERVICES],["keywords","Keywords","text","Comma separated, helps search engines"],
    ["date","Date","text","Optional — leave blank for today. Format: December 10, 2026"],["status","Status","select",[["published","Published"],["draft","Draft (hidden)"]]]]},
  jobs: { label: "Hiring", single: "job opening", list: x => [x.title, [x.type, x.location, x.department].filter(Boolean).join(" · "), x.status === "open", x.status], fields: [
    ["title","Job title","text"],["type","Type","select",["Full-time","Part-time","Internship","Contract"]],
    ["location","Location","text","e.g. Patna / Remote"],["department","Department","text"],
    ["description","Description","textarea big","Responsibilities, requirements, how to apply. Blank line = new paragraph."],
    ["applyEmail","Apply email","text","Applicants click Apply and email this address"],["applyUrl","Or apply link","text","Optional https:// link instead of email"],
    ["status","Status","select",[["open","Open"],["closed","Closed (hidden)"]]]]},
  notices: { label: "Notices", single: "notice", list: x => [x.text, x.link || "", x.status === "live", x.status], fields: [
    ["text","Notice text","text","Shown as a bar at the top of the website (max 300 characters)"],["link","Link","text","Optional https:// link"],
    ["status","Status","select",[["live","Live"],["hidden","Hidden"]]]]},
};

const el = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === "class") e.className = v; else if (k.startsWith("on")) e[k] = v; else if (v !== false && v != null) e.setAttribute(k, v); } kids.flat().forEach(c => e.append(c)); return e; };
async function api(path, method = "GET", body) {
  const r = await fetch(path, { method, credentials: "same-origin", headers: body ? { "Content-Type": "application/json" } : {}, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(j.error || "Request failed"); e.status = r.status; throw e; }
  return j;
}
const flash = (box, text, ok) => { box.replaceChildren(el("div", { class: "msg " + (ok ? "ok" : "err") }, text)); };

/* ---------- login ---------- */
function showLogin(note) {
  const msg = el("div");
  if (note) flash(msg, note, false);
  const u = el("input", { id: "u", autocomplete: "username", required: true }), p = el("input", { id: "p", type: "password", autocomplete: "current-password", required: true });
  const form = el("form", {}, el("label", { for: "u" }, "Username"), u, el("label", { for: "p" }, "Password"), p, msg, el("div", { class: "bar" }, el("button", { type: "submit" }, "Log in")));
  form.onsubmit = async e => { e.preventDefault(); try { await api("/api/login", "POST", { username: u.value, password: p.value }); start(); } catch (err) { flash(msg, err.message, false); } };
  $app.replaceChildren(el("div", { class: "card login" }, el("h2", { style: "margin-top:0;color:#12304c" }, "GFC Admin"), form));
  u.focus();
}

/* ---------- dashboard ---------- */
let tab = "blogs", me = "";
async function start() {
  try { me = (await api("/api/admin/me")).user; } catch { return showLogin(); }
  render();
}
function render() {
  const out = el("button", { class: "sec sm", onclick: async () => { await api("/api/admin/logout", "POST", {}).catch(() => {}); showLogin(); } }, "Log out");
  const head = el("header", {}, el("b", {}, "GFC Admin"), el("span", {}, me), out);
  const tabs = el("div", { class: "tabs" }, [...Object.keys(FORMS), "account"].map(k => el("button", { class: k === tab ? "on" : "", onclick: () => { tab = k; render(); } }, k === "account" ? "Account" : FORMS[k].label)));
  const body = el("div");
  $app.replaceChildren(head, el("main", {}, tabs, body));
  tab === "account" ? accountView(body) : listView(body);
}

async function listView(body) {
  const cfg = FORMS[tab], col = tab, msg = el("div"), list = el("div", { class: "card" }, "Loading…");
  body.append(el("div", { class: "bar", style: "margin:0 0 14px" }, el("button", { onclick: () => formView(body, col, null) }, "+ New " + cfg.single)), msg, list);
  try {
    const items = await api("/api/admin/" + col);
    if (!items.length) return list.replaceChildren("Nothing here yet.");
    list.replaceChildren(...items.map(x => {
      const [t, sub, on, st] = cfg.list(x);
      return el("div", { class: "item" }, el("div", { class: "t" }, el("b", {}, t), el("small", {}, sub)), el("span", { class: "tag" + (on ? "" : " off") }, st),
        el("button", { class: "sec sm", onclick: () => formView(body, col, x) }, "Edit"),
        el("button", { class: "dng sm", onclick: async () => { if (!confirm("Delete this " + cfg.single + "? This cannot be undone.")) return; try { await api(`/api/admin/${col}/${x.id}`, "DELETE"); render(); } catch (e) { flash(msg, e.message, false); } } }, "Delete"));
    }));
  } catch (e) { if (e.status === 401) return showLogin("Session expired. Please log in again."); list.replaceChildren(e.message); }
}

function formView(body, col, item) {
  const cfg = FORMS[col], msg = el("div"), inputs = {};
  const card = el("div", { class: "card" }, el("h3", { style: "margin-top:0" }, (item ? "Edit " : "New ") + cfg.single));
  cfg.fields.forEach(([key, label, kind, extra]) => {
    let inp;
    if (kind === "select") { inp = el("select", { id: "f_" + key }, extra.map((o, i) => Array.isArray(o) ? el("option", { value: o[0] }, o[1]) : el("option", { value: extra === SERVICES ? String(i) : o }, o))); }
    else if (kind.startsWith("textarea")) inp = el("textarea", { id: "f_" + key, class: kind.includes("big") ? "big" : "" });
    else inp = el("input", { id: "f_" + key, type: "text" });
    inp.value = item && item[key] != null ? item[key] : (kind === "select" ? inp.value : "");
    inputs[key] = inp;
    card.append(el("label", { for: "f_" + key }, label), inp);
    if (extra && kind !== "select") card.append(el("p", { class: "hint" }, extra));
  });
  const save = el("button", { onclick: async () => {
    const data = {}; for (const k in inputs) data[k] = inputs[k].value;
    save.disabled = true;
    try { await api(`/api/admin/${col}${item ? "/" + item.id : ""}`, item ? "PUT" : "POST", data); render(); }
    catch (e) { save.disabled = false; if (e.status === 401) return showLogin("Session expired. Please log in again."); flash(msg, e.message, false); }
  } }, item ? "Save changes" : "Publish");
  card.append(msg, el("div", { class: "bar" }, save, el("button", { class: "sec", onclick: render }, "Cancel")));
  body.replaceChildren(card);
  window.scrollTo(0, 0);
}

function accountView(body) {
  const msg = el("div"), cur = el("input", { type: "password", autocomplete: "current-password" }), nw = el("input", { type: "password", autocomplete: "new-password" });
  const go = el("button", { onclick: async () => { try { await api("/api/admin/password", "POST", { current: cur.value, next: nw.value }); cur.value = nw.value = ""; flash(msg, "Password changed.", true); } catch (e) { flash(msg, e.message, false); } } }, "Change password");
  body.append(el("div", { class: "card" }, el("h3", { style: "margin-top:0" }, "Change password"), el("label", {}, "Current password"), cur, el("label", {}, "New password ", el("small", {}, "(at least 10 characters)")), nw, msg, el("div", { class: "bar" }, go)));
}
start();
