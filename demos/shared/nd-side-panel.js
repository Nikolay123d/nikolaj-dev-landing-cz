(() => {
  "use strict";

  const source = document.currentScript?.src;
  const catalog = source ? new URL("../../index.html#catalog", source).href : "../../index.html#catalog";
  const locale = document.documentElement.lang.toLowerCase().split("-")[0];
  const messages = {
    cs: {menu:"Menu dema", close:"Zavřít menu", items:"Přejít na část", start:"Začátek stránky", catalog:"Všechna dema", guide:"O šabloně"},
    ru: {menu:"Меню демо", close:"Закрыть меню", items:"Перейти к разделу", start:"Начало страницы", catalog:"Все демо", guide:"О шаблоне"},
    uk: {menu:"Меню демо", close:"Закрити меню", items:"Перейти до розділу", start:"Початок сторінки", catalog:"Усі демо", guide:"Про шаблон"},
    en: {menu:"Demo menu", close:"Close menu", items:"Jump to a section", start:"Top of page", catalog:"All demos", guide:"About this template"}
  };
  const msg = messages[locale] || (/nikolaj-dev-landing-cz|\.cz\//i.test(location.href) ? messages.cs : messages.ru);
  const el = (tag, cls, label) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (label) node.textContent = label;
    return node;
  };
  const icon = (path) => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    const line = document.createElementNS(svg.namespaceURI, "path");
    line.setAttribute("d", path);
    svg.append(line);
    return svg;
  };
  const menuPath = "M4 6h12M4 12h16M4 18h10";
  const closePath = "m6 6 12 12M18 6 6 18";
  const arrowPath = "M5 12h14m-5-5 5 5-5 5";
  const idFromHash = (hash) => {
    try { return decodeURIComponent(hash.slice(1)); } catch (_) { return ""; }
  };
  const labelOf = (item) => (item?.innerText || item?.textContent || "").trim().replace(/\s+/g," ").replace(/\s*[↗↘→↓↑›»]+$/,"").slice(0,66);

  function install() {
    if (document.querySelector("#nd-side-dialog")) return;
    if (!("HTMLDialogElement" in window) || !HTMLDialogElement.prototype.showModal) return;

    const trigger = el("button", "nd-sp-trigger");
    trigger.type = "button";
    trigger.setAttribute("aria-label", msg.menu);
    trigger.title = msg.menu;
    trigger.setAttribute("aria-controls", "nd-side-dialog");
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-expanded", "false");
    trigger.append(icon(menuPath));

    const dialog = el("dialog", "nd-sp-dialog");
    dialog.id = "nd-side-dialog";
    dialog.setAttribute("aria-labelledby", "nd-side-title");

    const panel = el("div", "nd-sp-inner");
    const head = el("header", "nd-sp-head");
    const heading = el("h2", "", msg.menu);
    heading.id = "nd-side-title";
    const close = el("button", "nd-sp-close");
    close.type = "button";
    close.setAttribute("aria-label", msg.close);
    close.append(icon(closePath));
    head.append(heading, close);

    const main = el("div", "nd-sp-main");
    const nav = el("nav", "nd-sp-nav");
    nav.setAttribute("aria-label", msg.items);
    const list = el("ul", "nd-sp-list");
    nav.append(list);
    main.append(el("p", "nd-sp-kicker", msg.items), nav);

    const footer = el("div", "nd-sp-foot");
    const back = el("a", "nd-sp-catalog", msg.catalog);
    back.href = catalog;
    back.append(icon(arrowPath));
    footer.append(back);
    panel.append(head, main, footer);
    dialog.append(panel);
    document.body.append(trigger, dialog);

    let follow = null;
    const findSections = () => {
      const byId = new Map();
      const push = (target, title) => {
        if (!target || !title || target.closest("#nd-side-dialog, [hidden], dialog") || byId.has(target.id)) return;
        byId.set(target.id, title);
      };
      for (const link of document.querySelectorAll("header a[href], nav a[href]")) {
        if (link.closest("#nd-side-dialog")) continue;
        let url;
        try { url = new URL(link.href, location.href); } catch (_) { continue; }
        if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash || url.search !== location.search) continue;
        const id = idFromHash(url.hash);
        const title = labelOf(link);
        if (!id || !title || id === "main" || id === "top" || id === "home") continue;
        push(document.getElementById(id), title);
      }
      for (const s of document.querySelectorAll("main section[id], main [role=region][id], section[id]")) {
        if (!s.id || /^(main|top|home|hero|nd-side.*)$/.test(s.id)) continue;
        push(s, s.id === "studio-demo-guide" ? msg.guide : labelOf(s.querySelector("h2,h3")));
      }
      return [...byId].slice(0,7);
    };
    const appendLink = (id, name) => {
      const row = el("li");
      const link = el("a", "nd-sp-link", name);
      link.href = "#" + encodeURIComponent(id);
      link.append(icon(arrowPath));
      link.addEventListener("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return;
        event.preventDefault();
        follow = id;
        dialog.close();
      });
      row.append(link);
      list.append(row);
    };

    trigger.addEventListener("click", () => {
      if (dialog.open) return;
      list.replaceChildren();
      appendLink("", msg.start);
      findSections().forEach(([id,title]) => appendLink(id,title));
      dialog.showModal();
      trigger.setAttribute("aria-expanded", "true");
      document.documentElement.classList.add("nd-sp-open");
      close.focus({preventScroll:true});
    });
    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
    dialog.addEventListener("close", () => {
      trigger.setAttribute("aria-expanded", "false");
      document.documentElement.classList.remove("nd-sp-open");
      if (follow === null) {
        trigger.focus({preventScroll:true});
        return;
      }
      const id = follow;
      follow = null;
      const target = id ? document.getElementById(id) : document.querySelector("main h1, h1, main");
      if (target) {
        const focus = target.matches("h1,h2,h3") ? target : target.querySelector("h1,h2,h3") || target;
        if (!focus.hasAttribute("tabindex") && focus.tabIndex < 0) {
          focus.setAttribute("tabindex", "-1");
          focus.addEventListener("blur", () => focus.removeAttribute("tabindex"), {once:true});
        }
        focus.focus({preventScroll:true});
      }
      if (!id) {
        history.replaceState(null, "", location.pathname + location.search);
        window.scrollTo({top:0});
      } else if (target) {
        const hash = "#" + encodeURIComponent(id);
        if (location.hash !== hash) history.pushState(null, "", hash);
        target.scrollIntoView({block:"start"});
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install, {once:true});
  else install();
})();
