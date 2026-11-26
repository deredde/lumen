// Documentazione: indice laterale, pagine dei componenti con riquadro live, tema e primario dell'anteprima.
(function () {
  var S = window.SITE, D = window.LUMEN_DOCS;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };
  var I = function (n, s) { return S.icon(n, s || 16); };
  var RES = [{ id: "icone", label: "Icone" }, { id: "illustrazioni", label: "Illustrazioni" }, { id: "logo", label: "Logo" }];
  var width = "desktop", tab = "preview";

  // ---------- indice ----------
  var order = [];
  function toc() {
    order = [];
    var h = "<h4>Inizio</h4>" + D.pages.map(function (p) { order.push("p-" + p.id); return '<a href="#p-' + p.id + '" data-k="' + esc(p.label) + '">' + esc(p.label) + "</a>"; }).join("");
    h += "<h4>Risorse</h4>" + RES.map(function (p) { order.push("p-" + p.id); return '<a href="#p-' + p.id + '" data-k="' + p.label + '">' + p.label + "</a>"; }).join("");
    D.groups.forEach(function (g) {
      var cs = D.comps.filter(function (c) { return c.group === g; });
      h += '<div class="grp"><h4>' + esc(g) + "<span>" + cs.length + "</span></h4>" + cs.map(function (c) { order.push("c-" + c.name); return '<a href="#c-' + c.name + '" data-k="' + esc(c.name + " " + c.title + " " + g) + '">' + esc(c.name) + "</a>"; }).join("") + "</div>";
    });
    $("#toc").innerHTML = h;
  }
  function filter(q) {
    q = q.trim().toLowerCase();
    document.querySelectorAll("#toc a").forEach(function (a) { a.hidden = q && a.getAttribute("data-k").toLowerCase().indexOf(q) < 0; });
    document.querySelectorAll("#toc .grp").forEach(function (g) { g.hidden = !g.querySelector("a:not([hidden])"); });
    document.querySelectorAll("#toc > h4").forEach(function (h4) { var n = h4.nextElementSibling, any = false; while (n && n.tagName === "A") { if (!n.hidden) any = true; n = n.nextElementSibling; } h4.hidden = !any; });
  }

  // ---------- evidenziazione del codice (HTML con un po' di JS) ----------
  function hl(src) {
    var out = "", re = /(<!--[\s\S]*?-->|\/\/[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\\n])*')|(<\/?[a-zA-Z][\w-]*|\/?>)|(\s[a-zA-Z_:][\w:.-]*)(?==)|(\b\d+(?:\.\d+)?\b)|\b(const|let|var|function|return|if|else|for|new|true|false|null)\b/g, m, last = 0;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index)); last = re.lastIndex;
      if (m[1]) out += '<span class="tk-c">' + esc(m[1]) + "</span>";
      else if (m[2]) out += '<span class="tk-s">' + esc(m[2]) + "</span>";
      else if (m[3]) out += '<span class="tk-t">' + esc(m[3]) + "</span>";
      else if (m[4]) out += '<span class="tk-a">' + esc(m[4]) + "</span>";
      else if (m[5]) out += '<span class="tk-n">' + m[5] + "</span>";
      else out += '<span class="tk-k">' + m[6] + "</span>";
    }
    return out + esc(src.slice(last));
  }

  // ---------- barra del riquadro ----------
  // tema e primario dell'anteprima: valgono solo per ciò che guardi, non per il sito
  var P = { theme: S.theme, p: S.PRIMARY, h: 25 };
  function setP(k, v) { P[k] = v; syncBar(); }
  function swatches() { return '<span class="swatches" role="group" aria-label="Primario">' + S.PRIMARIES.map(function (x) { return '<button type="button" class="sw" style="--sw:' + x[0] + '" data-p="' + x[0] + '" aria-label="' + x[1] + '" title="' + x[1] + " · " + x[0] + '" aria-pressed="' + (P.p === x[0]) + '"></button>'; }).join("") + "</span>"; }
  function themeSeg() { return '<span class="seg" role="group" aria-label="Tema"><button type="button" data-t="dark" aria-pressed="' + (P.theme === "dark") + '">' + I("moon", 15) + 'Scuro</button><button type="button" data-t="light" aria-pressed="' + (P.theme === "light") + '">' + I("sun", 15) + "Chiaro</button></span>"; }
  function hueSlider() { return '<label class="hue"><input type="range" id="hue" min="0" max="359" value="' + P.h + '" aria-label="Tinta del primario"><output id="hue-v">' + P.p + "</output></label>"; }
  function toolbar(extra) { return '<div class="toolbar ds-glass">' + themeSeg() + swatches() + hueSlider() + '<span class="grow"></span>' + (extra || "") + '<button type="button" class="tb-btn" id="copy-theme">' + I("palette", 15) + "Copia token</button></div>"; }
  function syncBar() {
    document.querySelectorAll("[data-t]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-t") === P.theme); });
    document.querySelectorAll(".sw[data-p]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-p") === P.p); });
    var o = $("#hue-v"); if (o) o.textContent = P.p;
    document.querySelectorAll("iframe.live").forEach(function (f) { try { f.contentWindow.postMessage({ lumen: { theme: P.theme, p: P.p } }, "*"); } catch (e) {} });
    scale();
  }
  function tokensCss() {
    var pal = window.Lumen && Lumen.palette; if (!pal) return "";
    var r = pal.generate({ primary: P.p });
    return "/* Lumen · primario " + P.p + " · generato da palette.js: sostituisce tokens.css */\n" + pal.cssVars(r);
  }

  // ---------- pagine ----------
  function pager(key) {
    var i = order.indexOf(key), p = order[i - 1], n = order[i + 1];
    var lab = function (k) { var c = k.slice(2); if (k[0] === "c") return c; var pg = D.pages.find(function (x) { return x.id === c; }) || RES.find(function (x) { return x.id === c; }); return pg ? pg.label : c; };
    return '<nav class="pager">' + (p ? '<a class="ds-glass" href="#' + p + '"><span>Precedente</span><b>' + esc(lab(p)) + "</b></a>" : "<span></span>") + (n ? '<a class="ds-glass next" href="#' + n + '"><span>Successivo</span><b>' + esc(lab(n)) + "</b></a>" : "") + "</nav>";
  }
  function compPage(c) {
    var src = "frame/" + c.name + ".html?theme=" + P.theme + "&p=" + encodeURIComponent(P.p.replace("#", ""));
    var open = '<a class="tb-btn" href="frame/' + c.name + '.html" target="_blank" rel="noopener">' + I("external", 15) + "Apri</a>";
    var wseg = '<span class="seg" role="group" aria-label="Larghezza"><button type="button" data-w="desktop" aria-pressed="' + (width === "desktop") + '">' + I("monitor", 15) + 'Desktop</button><button type="button" data-w="phone" aria-pressed="' + (width === "phone") + '">' + I("smartphone", 15) + "Telefono</button></span>";
    return '<div class="crumb">Componenti · <b>' + esc(c.group) + "</b></div><h1>" + esc(c.name) + "</h1>" + (c.lead ? '<p class="lead">' + esc(c.lead) + "</p>" : "") +
      toolbar(wseg + open) +
      '<div class="ds-tabs doc-tabs" role="tablist"><button type="button" class="ds-tab" role="tab" data-tab="preview" aria-selected="' + (tab === "preview") + '">Anteprima</button><button type="button" class="ds-tab" role="tab" data-tab="code" aria-selected="' + (tab === "code") + '">Codice</button></div>' +
      '<div class="viewer' + (width === "phone" ? " phone" : "") + '" ' + (tab === "code" ? "hidden" : "") + '><iframe class="live" title="Anteprima di ' + esc(c.name) + '" src="' + src + '" style="height:' + c.height + 'px" data-min="' + Math.min(c.height, 240) + '" loading="lazy"></iframe></div>' +
      '<div class="codebox" ' + (tab === "preview" ? "hidden" : "") + '><button type="button" class="copy ds-btn ds-btn--sm" id="copy-code">' + I("copy", 15) + 'Copia</button><pre><code>' + hl(c.code || "<!-- Codice non disponibile -->") + "</code></pre></div>" +
      '<div class="prose">' + c.html + "</div>" + pager("c-" + c.name);
  }
  function textPage(p) {
    var extra = "";
    if (p.special === "colore") extra = toolbar() + '<div class="scale" id="scale"></div>';
    if (p.id === "introduzione") extra = '<div class="cards">' + D.groups.map(function (g) { var cs = D.comps.filter(function (c) { return c.group === g; }); return '<a class="ds-glass" href="#c-' + cs[0].name + '"><b>' + esc(g) + "</b><span>" + cs.length + " · " + esc(cs.slice(0, 4).map(function (c) { return c.name; }).join(", ")) + "</span></a>"; }).join("") + "</div>";
    if (p.id === "ai") extra = '<div class="cards"><a class="ds-glass" href="https://github.com/deredde/lumen/blob/main/CLAUDE.md" target="_blank" rel="noopener"><b>CLAUDE.md · AGENTS.md</b><span>Le istruzioni: cosa leggere, come costruire, come segnalare</span></a><a class="ds-glass" href="https://github.com/deredde/lumen/blob/main/regole.md" target="_blank" rel="noopener"><b>regole.md</b><span>44 regole, ognuna con il perché e cosa fare invece</span></a><a class="ds-glass" href="https://github.com/deredde/lumen/blob/main/componenti.md" target="_blank" rel="noopener"><b>componenti.md</b><span>Tutti i componenti con le regole che li riguardano</span></a><a class="ds-glass" href="https://raw.githubusercontent.com/deredde/lumen/main/llms.txt" target="_blank" rel="noopener"><b>llms.txt</b><span>La mappa della repo per le AI</span></a></div>';
    return '<div class="crumb">Guida</div><h1>' + esc(p.label) + "</h1>" + (p.lead ? '<p class="lead">' + esc(p.lead) + "</p>" : "") + extra + '<div class="prose">' + p.html + "</div>" + pager("p-" + p.id);
  }
  // campioni del primario: generati dal vivo dentro un contenitore, il sito non cambia
  var SCALE = [["primary", "Primario"], ["primary-text", "Primario come testo"], ["primary-soft", "Scelta fatta"], ["accent", "Accento"], ["glow-hot", "Luce del brand"], ["ground", "Fondo"], ["base", "Base"], ["ink", "Testo"], ["ink-muted", "Testo secondario"], ["success", "Successo"], ["warning", "Avviso"], ["danger", "Errore"], ["chart-1", "Serie 1"], ["chart-2", "Serie 2"], ["chart-3", "Serie 3"], ["chart-4", "Serie 4"]];
  function scale() {
    var el = $("#scale"); if (!el) return;
    el.setAttribute("data-theme", P.theme); el.removeAttribute("style");
    if (P.p !== S.PRIMARY && window.Lumen && Lumen.recolor) Lumen.recolor(P.p, { target: el, mode: P.theme });
    if (!el.firstChild) el.innerHTML = '<div class="scale-hero ds-moment"><span class="t-label">Il tuo primario</span><b>Prenota ora</b><div class="row"><button type="button" class="ds-btn ds-btn--primary">Paga € 36,00</button><button type="button" class="ds-btn ds-btn--on-brand">Al calendario</button></div></div><div class="scale-grid">' + SCALE.map(function (x) { return '<div class="ds-glass"><i style="background:var(--' + x[0] + ')"></i><b>' + x[1] + "</b><span>--" + x[0] + "</span></div>"; }).join("") + '</div><div class="scale-ramp">' + ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"].map(function (k) { return '<i style="background:var(--primary-' + k + ')" title="primary-' + k + '"></i>'; }).join("") + "</div>";
  }
  function iconsPage() {
    var all = (window.Lumen && Lumen.icons) || [];
    return '<div class="crumb">Risorse</div><h1>Icone</h1><p class="lead">' + all.length + ' icone a tratto 1,75 su griglia 24, nello stile di Lucide. Clicca un\'icona per copiarne il markup: <code>&lt;svg class="i"&gt;&lt;use href="#i-nome"/&gt;&lt;/svg&gt;</code> oppure <code>Lumen.icon(\'nome\')</code>.</p><div class="side-search ds-glass" style="max-width:420px">' + I("search", 16) + '<input id="iq" type="search" placeholder="Cerca un\'icona" aria-label="Cerca un\'icona" autocomplete="off"></div><div class="icons-all" id="icons"></div>' + pager("p-icone");
  }
  function paintIcons(q) {
    var all = ((window.Lumen && Lumen.icons) || []).filter(function (x) { return !q || x.indexOf(q) >= 0; });
    $("#icons").innerHTML = all.map(function (x) { return '<button type="button" class="ds-glass" data-icon="' + x + '" title="' + x + '"><svg class="i"><use href="#i-' + x + '"/></svg><span>' + x + "</span></button>"; }).join("") || '<p class="lead">Nessuna icona con questo nome.</p>';
  }
  function illsPage() {
    var gs = (window.Lumen && Lumen.ill && Lumen.ill.groups) || [], n = 0; gs.forEach(function (g) { n += g[1].length; });
    return '<div class="crumb">Risorse</div><h1>Illustrazioni</h1><p class="lead">' + n + ' illustrazioni animate per vuoti, esiti e messaggi. Prendono i colori dal primario e dal tema. Si muovono da sole; usa <code>&lt;div data-ill="nome"&gt;&lt;/div&gt;</code>.</p><div id="ills">' + gs.map(function (g) {
      return '<section class="prose" style="max-width:none;margin-top:8px"><h3>' + esc(g[0]) + '</h3><div class="ills-all">' + g[1].map(function (i) { return '<button type="button" class="ds-glass" data-copy="' + i[0] + '"><div data-ill="' + i[0] + '" data-size="104" data-play="hover"></div><b>' + esc(i[1]) + "</b><span>" + i[0] + "</span></button>"; }).join("") + "</div></section>";
    }).join("") + "</div>" + pager("p-illustrazioni");
  }
  function logoPage() {
    var files = [["logo-scuro", true], ["logo-chiaro", false], ["simbolo", true], ["simbolo", false]];
    return '<div class="crumb">Risorse</div><h1>Logo</h1><p class="lead">La scintilla sul primario e la parola Lumen in Inter ExtraBold. «Scuro» e «chiaro» indicano il fondo su cui va il file. Nei progetti il marchio si sostituisce con quello della marca, dentro <code>.ds-brand__mark</code>.</p><div class="logos">' + files.map(function (f) { return '<figure class="ds-glass' + (f[1] ? " dark" : " light") + '"><img src="assets/logo/' + f[0] + '.svg" alt="' + f[0] + '"><figcaption>' + f[0] + ".svg</figcaption></figure>"; }).join("") + "</div>" + pager("p-logo");
  }

  function route() {
    var k = location.hash.slice(1) || "p-introduzione", el = $("#content"), html = "";
    var c = k[0] === "c" && D.comps.find(function (x) { return "c-" + x.name === k; });
    var p = k[0] === "p" && D.pages.find(function (x) { return "p-" + x.id === k; });
    if (c) html = compPage(c);
    else if (p) html = textPage(p);
    else if (k === "p-icone") html = iconsPage();
    else if (k === "p-illustrazioni") html = illsPage();
    else if (k === "p-logo") html = logoPage();
    else { k = "p-introduzione"; html = textPage(D.pages[0]); }
    el.innerHTML = html;
    document.title = (c ? c.name : p ? p.label : k === "p-icone" ? "Icone" : k === "p-illustrazioni" ? "Illustrazioni" : k === "p-logo" ? "Logo" : "Documentazione") + " · Lumen";
    document.querySelectorAll("#toc a").forEach(function (a) { var on = a.getAttribute("href") === "#" + k; a.classList.toggle("on", on); if (on) a.scrollIntoView({ block: "nearest" }); });
    if (k === "p-icone") { paintIcons(""); $("#iq").addEventListener("input", function () { paintIcons(this.value.trim().toLowerCase()); }); }
    if (k === "p-illustrazioni" && window.Lumen && Lumen.ill) Lumen.ill.mount(el);
    if (window.Lumen) Lumen.enhance(el);
    scale();
    $("#side").classList.remove("open"); $("#side-btn").setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
  }

  // ---------- eventi ----------
  document.addEventListener("click", function (e) {
    var t = e.target.closest("button, a"); if (!t) return;
    if (t.hasAttribute("data-t")) setP("theme", t.getAttribute("data-t"));
    else if (t.hasAttribute("data-p")) setP("p", t.getAttribute("data-p"));
    else if (t.hasAttribute("data-w")) { width = t.getAttribute("data-w"); var v = $(".viewer"); if (v) v.classList.toggle("phone", width === "phone"); document.querySelectorAll("[data-w]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-w") === width); }); }
    else if (t.hasAttribute("data-tab")) { tab = t.getAttribute("data-tab"); document.querySelectorAll("[data-tab]").forEach(function (b) { b.setAttribute("aria-selected", b.getAttribute("data-tab") === tab); }); $(".viewer").hidden = tab !== "preview"; $(".codebox").hidden = tab !== "code"; }
    else if (t.id === "copy-code") { S.copy($(".codebox code").textContent, function () { S.toast("Codice copiato"); }); }
    else if (t.id === "copy-theme") { S.copy(tokensCss(), function () { S.toast("Token copiati: sostituiscono tokens.css"); }); }
    else if (t.hasAttribute("data-icon")) { var n = t.getAttribute("data-icon"); S.copy('<svg class="i"><use href="#i-' + n + '"/></svg>', function () { S.toast("Copiato: " + n); }); }
    else if (t.hasAttribute("data-copy")) { var m = t.getAttribute("data-copy"); S.copy('<div data-ill="' + m + '"></div>', function () { S.toast("Copiato: " + m); }); }
    else if (t.id === "side-btn") { var s = $("#side"), o = !s.classList.contains("open"); s.classList.toggle("open", o); t.setAttribute("aria-expanded", o); }
  });
  document.addEventListener("input", function (e) {
    if (e.target.id === "hue") { P.h = +e.target.value; setP("p", S.hueHex(P.h)); }
    if (e.target.id === "q") filter(e.target.value);
  });
  addEventListener("message", function (e) {
    var m = e.data; if (!m || !m.lumenH) return;
    document.querySelectorAll("iframe.live").forEach(function (f) { if (f.contentWindow === e.source) f.style.height = Math.max(+f.getAttribute("data-min") || 200, Math.min(m.lumenH, 1600)) + "px"; });
  });
  addEventListener("keydown", function (e) { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); var s = $("#side"); if (getComputedStyle($("#side-btn")).display !== "none") s.classList.add("open"); $("#q").focus(); } });
  S.on(function () { P.theme = S.theme; syncBar(); });
  addEventListener("hashchange", route);
  document.addEventListener("DOMContentLoaded", function () { toc(); route(); });
})();
