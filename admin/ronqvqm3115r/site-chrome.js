/* Copies the live home page top bar and footer, with their styles, so they always match. */
(() => {
  const home = new URL("../../index.html", location.href), f = document.createElement("iframe");
  f.style.cssText = "position:absolute;left:-9999px;width:" + innerWidth + "px;height:800px;visibility:hidden";
  f.setAttribute("aria-hidden", "true"); f.tabIndex = -1;
  f.onload = () => {
    const d = f.contentDocument;
    let css = "";
    for (const sh of d.styleSheets) {
      try { for (const r of sh.cssRules) css += r.cssText.replace(/:root/g, ":host").replace(/(^|[,}]\s*)body(\[[^\]]*\])?(?=[\s{,:])/g, "$1.page$2") + "\n"; }
      catch (e) { /* Google Fonts: linked below */ }
    }
    d.querySelectorAll('link[href*="fonts.googleapis"]').forEach(l => document.head.append(l.cloneNode()));
    const mount = (id, el) => {
      if (!el) return;
      const root = document.getElementById(id).attachShadow({ mode: "open" });
      const page = document.createElement("div"), style = document.createElement("style");
      page.className = "page"; page.dataset.d = d.body.dataset.d || "";
      style.textContent = css;
      page.append(document.importNode(el, true));
      page.querySelectorAll("[href]").forEach(a => { const h = a.getAttribute("href"); if (!/^(https?:|mailto:|tel:)/.test(h)) a.href = new URL(h, home).href; });
      page.querySelectorAll("[src]").forEach(i => { i.src = new URL(i.getAttribute("src"), home).href; });
      page.addEventListener("click", e => {
        if (e.target.closest("#ftop")) { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); return; }
        const b = e.target.closest("button");
        if (!b) return;
        const dd = b.closest(".dd"), open = dd && dd.classList.contains("o");
        page.querySelectorAll(".dd.o").forEach(x => x.classList.remove("o"));
        if (dd) { if (!open) dd.classList.add("o"); }
        else location.href = home.href + (b.dataset.go ? "#contact" : "");
      });
      root.append(style, page);
    };
    mount("site-top", d.querySelector("header"));
    mount("site-foot", d.querySelector("footer.gf"));
    f.remove();
  };
  f.src = home.href;
  document.body.append(f);
})();
