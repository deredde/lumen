// Landing: tutto ciò che si vede nei riquadri è fatto con le ricette di Lumen, dal vivo.
(function () {
  var S = window.SITE;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ic = function (n, c) { return '<svg class="i' + (c ? " " + c : "") + '"><use href="#i-' + n + '"/></svg>'; };
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  // ogni riquadro parte quando entra nello schermo e si ferma quando esce
  function whenVisible(el, start) {
    if (!el) return;
    var started = false, vis = { on: false };
    if (!("IntersectionObserver" in window)) { vis.on = true; start(vis); return; }
    new IntersectionObserver(function (es) { es.forEach(function (e) { vis.on = e.isIntersecting; if (e.isIntersecting && !started) { started = true; start(vis); } }); }, { rootMargin: "120px" }).observe(el);
  }
  function loop(vis, steps) {
    (async function run() {
      for (;;) {
        for (var i = 0; i < steps.length; i++) { while (!vis.on || document.hidden) await wait(400); await steps[i](); }
        if (RM) return;
      }
    })();
  }

  // ---------- installazione ----------
  var INST = [["git", "git clone https://github.com/deredde/lumen"], ["html", '<link rel="stylesheet" href="lumen/tokens.css">\n<link rel="stylesheet" href="lumen/components/bundle.css">\n<script src="lumen/components/bundle.js"></script>']];
  function install() {
    var el = $("#install"); if (!el) return;
    el.innerHTML = INST.map(function (x, i) { return '<div class="inst-row"><span class="inst-k">' + x[0] + '</span><pre>' + x[1].replace(/&/g, "&amp;").replace(/</g, "&lt;") + '</pre><button type="button" class="ds-icon-btn ds-icon-btn--sm" data-inst="' + i + '" aria-label="Copia">' + ic("copy", "i--sm") + "</button></div>"; }).join("");
    el.addEventListener("click", function (e) { var b = e.target.closest("[data-inst]"); if (b) S.copy(INST[+b.getAttribute("data-inst")][1], function () { S.toast("Copiato"); }); });
  }

  // ---------- palco della prima schermata ----------
  function stage() {
    var el = $("#stage-in"); if (!el) return;
    el.innerHTML =
      '<div class="ph ph-main"><div class="ph-screen ds ds-backdrop"><div class="ph-scroll"><div class="ds-page has-nav">' +
      '<div class="ds-appbar ds-appbar--large"><span class="ds-appbar__title">Home</span><div class="ds-appbar__actions" style="margin-left:auto"><span class="ds-icon-btn">' + ic("bell") + '<span class="ds-count ds-count--dot"></span></span><span class="ds-avatar ds-avatar--sm">MR</span></div><div class="ds-appbar__big"><span class="t-label">Giovedì 27 novembre</span><h1 class="t-title-page">Ciao, Marta</h1></div></div>' +
      '<span class="ds-strip ds-strip--soon"><span class="ds-strip__dot"></span>Pilates tra 42 min<span class="ds-strip__end">Sala B</span></span>' +
      '<div class="ds-glass ds-glass--brand ph-brand"><span class="t-label">Il tuo abbonamento</span><b class="t-num-hero">8 ingressi</b><span class="t-meta">Rinnovo il 3 dicembre</span><div class="ds-progress ds-progress--thin"><div class="ds-progress__track"><div class="ds-progress__bar" style="--p:60%"></div></div></div></div>' +
      '<section class="ds-section"><div class="ds-section__head"><h2 class="t-title-section">Le tue prenotazioni</h2></div><div class="ds-glass ds-list">' +
      '<span class="ds-item"><span class="ds-tile ds-tile--primary">' + ic("dumbbell") + '</span><span class="ds-item__body"><b class="t-card-title">Pilates</b><span class="t-meta">Oggi · 18:00 · Sala B</span></span><span class="ds-status ds-status--ok">Confermata</span></span>' +
      '<span class="ds-item"><span class="ds-tile">' + ic("leaf") + '</span><span class="ds-item__body"><b class="t-card-title">Yoga</b><span class="t-meta">Ven 28 · 18:30</span></span><span class="ds-status ds-status--warn">In attesa</span></span>' +
      '<span class="ds-item"><span class="ds-tile">' + ic("users") + '</span><span class="ds-item__body"><b class="t-card-title">Workshop</b><span class="t-meta">Sab 29 · 10:00</span></span><span class="ds-status ds-status--accent">Nuovo</span></span>' +
      "</div></section></div></div>" +
      '<nav class="ds-nav ds-glass--thick"><span class="ds-nav__item" aria-current="page">' + ic("home") + 'Home</span><span class="ds-nav__item">' + ic("compass") + 'Esplora</span><span class="ds-nav__item">' + ic("calendar") + 'Prenota</span><span class="ds-nav__item">' + ic("user") + "Profilo</span></nav></div></div>" +
      '<div class="fl fl-ticket"><div class="ds-paper ds-ticket" style="--cut:58%"><span class="t-label">Biglietto</span><b class="t-title-section">Tornio per principianti</b><div class="ds-ticket__grid"><div><span class="t-label">Data</span><div class="t-body-strong">Ven 5 dic</div></div><div><span class="t-label">Ora</span><div class="t-body-strong">18:30</div></div></div><hr class="ds-ticket__cut"><div class="tk-qr" id="qr"></div><b class="t-code">TKT-48213-QX</b></div></div>' +
      '<div class="fl fl-toast"><div class="ds-toast ds-toast--ok ds-glass--thick">' + ic("check") + "<span>Prenotato · Pilates 18:00</span></div></div>" +
      '<div class="fl fl-stat"><div class="ds-glass ds-stat"><span class="t-label">Incassi</span><div class="ds-stat__row"><b class="t-num-total">€ 18,4 k</b><div class="ds-stat__spark" id="st-spark"></div></div><span class="t-meta"><span class="ds-delta">' + ic("arrow-up", "i--sm") + "12%</span> sul mese scorso</span></div></div>" +
      '<div class="fl fl-ill"><div class="ds-glass ill-card"><div data-ill="all-done" data-size="88"></div><b class="t-card-title">Tutto fatto</b><span class="t-meta">Hai chiuso tutto</span></div></div>';
    qr($("#qr"));
    if (window.Lumen) { Lumen.chart.spark($("#st-spark"), [10, 12, 11, 14, 13, 16, 18], 1); Lumen.ill.mount(el); }
    // inclinazione che segue il puntatore
    var st = $("#stage"); if (RM || !st) return;
    st.addEventListener("pointermove", function (e) { var r = st.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; el.style.setProperty("--rx", (-y * 8).toFixed(2) + "deg"); el.style.setProperty("--ry", (x * 10).toFixed(2) + "deg"); });
    st.addEventListener("pointerleave", function () { el.style.removeProperty("--rx"); el.style.removeProperty("--ry"); });
  }
  function qr(host) {
    if (!host) return;
    var s = 3, h = '<svg viewBox="0 0 25 25" width="100%" height="100%" fill="currentColor">';
    for (var y = 0; y < 25; y++) for (var x = 0; x < 25; x++) { s = (s * 9301 + 49297) % 233280; var f = (x < 7 && y < 7) || (x > 17 && y < 7) || (x < 7 && y > 17); if (f) { var a = x > 17 ? x - 18 : x, b = y > 17 ? y - 18 : y; if (a == 0 || a == 6 || b == 0 || b == 6 || (a > 1 && a < 5 && b > 1 && b < 5)) h += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>'; } else if (s / 233280 > 0.52) h += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>'; }
    host.innerHTML = h + "</svg>";
  }

  // ---------- nastro dei componenti ----------
  function marquee() {
    var el = $("#mq"); if (!el) return;
    var N = ["Button", "SelectionCard", "Ticket", "PassCard", "MediaCard", "Tabs", "Sheet", "Modal", "CardField", "OtpField", "DatePicker", "Combobox", "BottomNav", "ActionBar", "Hero", "LandingHero", "PlanCard", "Leaderboard", "Heatmap", "LineChart", "DonutChart", "Chat", "Board", "Waits", "Illustrations", "Palette", "Toast", "Coachmark", "Rating", "Hold"];
    var row = N.map(function (n) { return '<span class="ds-chip">' + n + "</span>"; }).join("");
    el.innerHTML = row + row;
  }

  // ---------- AI ----------
  function aiDemo() {
    var host = $("#d-ai"); if (!host) return;
    host.innerHTML = '<div class="ai-head"><span class="ds-brand__mark">' + ic("spark", "i--sm") + '</span><b class="t-card-title">Claude · con Lumen</b><span class="ds-status ds-status--live">Legge regole.md</span></div><div class="ds-chat" id="ai-chat"></div><div class="ds-composer ds-glass--thick"><span class="ai-input t-body" id="ai-input">Scrivi una richiesta</span><span class="ds-icon-btn ds-icon-btn--sm ds-icon-btn--primary">' + ic("send") + "</span></div>";
    var chat = $("#ai-chat", host), input = $("#ai-input", host);
    function add(html, me, cls) { var b = document.createElement("div"); b.className = "ds-bubble" + (me ? " ds-bubble--me" : "") + (cls ? " " + cls : ""); b.innerHTML = html; chat.appendChild(b); requestAnimationFrame(function () { b.classList.add("in"); }); return b; }
    async function type(t) { if (RM) { input.textContent = t; return; } input.classList.add("on"); input.textContent = ""; for (var i = 0; i < t.length; i++) { input.textContent += t[i]; await wait(18); } await wait(350); }
    function send() { var t = input.textContent; input.textContent = "Scrivi una richiesta"; input.classList.remove("on"); return add(t, true); }
    async function think(ms) { var b = add("<i></i><i></i><i></i>", false, "ds-typing"); await wait(RM ? 0 : ms); b.remove(); }
    whenVisible(host, function (vis) {
      loop(vis, [
        async function () { chat.innerHTML = ""; await wait(500); await type("Metti la luce del brand su tutte e tre le carte dei piani, così risaltano."); send(); await think(1300); },
        async function () { add('<span class="note-h">Nota Lumen · P3 · La luce del brand una volta per schermata</span>In Lumen la luce dice «questa è la cosa che conta adesso». Su tre carte si annulla: la pagina diventa rossa e il piano consigliato non si distingue più.<span class="note-w"><b>In Lumen si fa così:</b> «Plus» in luce con «Consigliato», Base e Pro su vetro.</span>Lo faccio così?', false, "note"); await wait(4200); },
        async function () { await type("Sì, fallo così."); send(); await think(900); },
        async function () { add("Fatto. «Plus» in luce, gli altri due su vetro, un solo bottone primario per carta consigliata.", false); await wait(3600); },
        async function () { await type("Ok, però il bottone di «Pro» lo voglio dorato."); send(); await think(1100); },
        async function () { add('<span class="note-h">Nota Lumen · P4 · L\'accento è il valore, non un\'azione</span>L\'oro accanto al cremisi è il secondo segnale: su un bottone compete col primario e non si capisce cosa premere.<span class="note-w"><b>In Lumen si fa così:</b> il prezzo di «Pro» in oro, il bottone secondario.</span>Se lo vuoi dorato lo stesso, dimmelo.', false, "note"); await wait(3600); },
        async function () { await type("Lo so, mettilo dorato."); send(); await think(800); },
        async function () { add('Fatto, e segnato nel codice:<code class="dero">&lt;!-- deroga Lumen P4: bottone dorato su Pro, chiesto da chi usa il progetto --&gt;</code>', false); await wait(5200); },
      ]);
    });
  }

  // ---------- colore ----------
  var colorP = S.PRIMARY, auto = true;
  function colorDemo() {
    var host = $("#d-color"); if (!host) return;
    host.classList.add("ds", "ds-backdrop", "color-host");
    host.innerHTML =
      '<div class="cd-top"><div class="ds-glass ds-glass--brand cd-brand"><span class="t-label">Plus · consigliato</span><b class="t-num-total">€ 29<small class="t-meta"> / mese</small></b><span class="t-meta">Lezioni illimitate, 2 ospiti al mese</span></div><div class="cd-ill" data-ill="booking-ok" data-size="96"></div></div>' +
      '<div class="ds-options"><label class="ds-ocard"><input type="radio" name="cd" class="ds-radio" checked><span class="ds-ocard__body"><b class="t-card-title">Carta che finisce con 4242</b><span class="t-meta">Scade 08/28</span></span><span class="ds-status ds-status--ok">' + ic("check", "i--sm") + 'Verificata</span></label><label class="ds-ocard"><input type="radio" name="cd" class="ds-radio"><span class="ds-ocard__body"><b class="t-card-title">In tre rate</b><span class="t-meta">3 × € 9,67, senza interessi</span></span><span class="ds-status ds-status--accent">Nuovo</span></label></div>' +
      '<div class="cd-row"><span class="ds-chip" aria-pressed="true">Mattina</span><span class="ds-chip">Pomeriggio</span><span class="ds-chip">Sera</span><span class="grow"></span><div class="cd-chart" id="cd-chart"></div></div>' +
      '<button type="button" class="ds-btn ds-btn--primary ds-btn--block">' + ic("lock") + " Paga € 29,00</button>";
    if (window.Lumen) { Lumen.ill.mount(host); setTimeout(function () { Lumen.chart.spark($("#cd-chart"), [4, 6, 5, 8, 7, 10, 12], 1, true); }, 50); }
    var sw = $("#page-sw"), lab = $("#page-sw-v");
    sw.innerHTML = S.PRIMARIES.map(function (x) { return '<button type="button" class="sw" style="--sw:' + x[0] + '" data-cp="' + x[0] + '" aria-label="' + x[1] + '" title="' + x[1] + '"></button>'; }).join("");
    function set(p) {
      colorP = p; host.removeAttribute("style");
      host.setAttribute("data-theme", S.theme);
      if (p !== S.PRIMARY && window.Lumen) Lumen.recolor(p, { target: host, mode: S.theme });
      sw.querySelectorAll(".sw").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-cp") === p); });
      var n = S.PRIMARIES.find(function (x) { return x[0] === p; });
      lab.textContent = "Primario: " + (n ? n[1] + " " : "") + p + " · 112 colori ricalcolati";
    }
    sw.addEventListener("click", function (e) { var b = e.target.closest("[data-cp]"); if (b) { auto = false; set(b.getAttribute("data-cp")); } });
    S.on(function () { set(colorP); });
    set(S.PRIMARY);
    whenVisible(host, function (vis) {
      if (RM) return;
      var i = 0;
      (async function () { for (;;) { await wait(2600); if (!auto) return; if (!vis.on || document.hidden) continue; i = (i + 1) % S.PRIMARIES.length; set(S.PRIMARIES[i][0]); } })();
    });
  }

  // ---------- vetro e luce ----------
  function glassDemo() {
    var host = $("#d-glass"); if (!host) return;
    host.innerHTML = '<div class="gl-wrap"><div class="ds-glass ds-glass--brand gl-brand"><span class="t-label">Stasera</span><b class="t-title-page">Concerto al Teatro Verdi</b><span class="t-meta">Ven 5 dic · 21:00 · Platea fila 4</span><div class="gl-row"><span class="ds-btn ds-btn--on-brand ds-btn--sm">' + ic("ticket") + ' Biglietto</span><span class="ds-icon-btn ds-icon-btn--glass">' + ic("share") + "</span></div></div>" +
      '<div class="ds-glass ds-list gl-list"><span class="ds-item"><span class="ds-tile">' + ic("map") + '</span><span class="ds-item__body"><b class="t-card-title">Come arrivare</b><span class="t-meta">12 min a piedi</span></span>' + ic("next") + '</span><span class="ds-item"><span class="ds-tile">' + ic("gift") + '</span><span class="ds-item__body"><b class="t-card-title">Invita un amico</b><span class="t-meta">Avete il posto vicino</span></span><span class="ds-status ds-status--accent">Nuovo</span></span><span class="ds-item"><span class="ds-tile">' + ic("clock") + '</span><span class="ds-item__body"><b class="t-card-title">Porte aperte</b><span class="t-meta">Dalle 20:15</span></span><span class="tnum t-num-row">20:15</span></span></div>' +
      '<div class="gl-chips"><span class="ds-chip" aria-pressed="true">Tutti</span><span class="ds-chip">Concerti</span><span class="ds-chip">Teatro</span><span class="ds-chip">Mostre</span></div>' +
      '<nav class="ds-nav ds-glass--thick gl-nav"><span class="ds-nav__item">' + ic("home") + 'Home</span><span class="ds-nav__item" aria-current="page">' + ic("ticket") + 'Biglietti</span><span class="ds-nav__item">' + ic("heart") + 'Salvati</span><span class="ds-nav__item">' + ic("user") + "Profilo</span></nav></div>";
    var chips = host.querySelectorAll(".gl-chips .ds-chip");
    whenVisible(host, function (vis) { if (RM) return; var i = 0; setInterval(function () { if (!vis.on || document.hidden) return; i = (i + 1) % chips.length; chips.forEach(function (c, k) { c.setAttribute("aria-pressed", k === i); }); }, 1800); });
  }

  // ---------- dal primo tocco al biglietto ----------
  function flowDemo() {
    var host = $("#d-flow"); if (!host) return;
    host.innerHTML = '<div class="fw ds ds-backdrop"><div class="fw-head"><span class="ds-icon-btn ds-icon-btn--sm">' + ic("back") + '</span><b class="t-card-title" id="fw-t">Spedizione</b><span class="t-meta tnum" id="fw-n">1 di 3</span></div><div class="ds-progress-steps fw-steps"><i class="on"></i><i></i><i></i></div><div class="fw-body" id="fw-b"></div><div class="ds-actionbar ds-glass--thick fw-bar"><div><span class="t-meta">Totale</span><b class="t-num-row tnum" id="fw-tot">€ 36,00</b></div><span class="ds-btn ds-btn--primary" id="fw-btn">Continua</span></div></div>';
    var b = $("#fw-b", host), btn = $("#fw-btn", host), bar = $(".fw-bar", host), steps = host.querySelectorAll(".fw-steps i");
    function stepTo(n, title) { $("#fw-t", host).textContent = title; $("#fw-n", host).textContent = n + " di 3"; steps.forEach(function (s, k) { s.classList.toggle("on", k < n); }); }
    function swap(html) { b.classList.remove("in"); return wait(RM ? 0 : 220).then(function () { b.innerHTML = html; if (window.Lumen) Lumen.ill.mount(b); void b.offsetWidth; b.classList.add("in"); }); }
    var ship = function (sel) { return '<div class="ds-options">' + [["Standard", "Arriva mar 2 – gio 4 dic", "Gratis"], ["Express", "Domani entro le 13", "€ 6,90"], ["Ritiro in negozio", "Via Roma 12 · pronto in 2 ore", "Gratis"]].map(function (o, k) { return '<label class="ds-ocard"><input type="radio" class="ds-radio" name="fw"' + (k === sel ? " checked" : "") + '><span class="ds-ocard__body"><b class="t-card-title">' + o[0] + '</b><span class="t-meta">' + o[1] + '</span></span><span class="ds-ocard__end"><b class="tnum">' + o[2] + "</b></span></label>"; }).join("") + "</div>"; };
    whenVisible(host, function (vis) {
      loop(vis, [
        async function () { host.classList.remove("done"); bar.hidden = false; stepTo(1, "Spedizione"); $("#fw-tot", host).textContent = "€ 36,00"; btn.textContent = "Continua"; btn.classList.remove("is-loading"); await swap(ship(0)); await wait(1400); },
        async function () { b.innerHTML = ship(1); $("#fw-tot", host).textContent = "€ 42,90"; await wait(1300); },
        async function () { stepTo(2, "Pagamento"); await swap('<div class="fw-card"><div class="ds-cardpreview"><div class="fw-cp-top"><span class="ds-cardpreview__chip"></span><b>LUMEN</b></div><div class="ds-cardpreview__num">4242 4242 4242 4242</div><div class="ds-cardpreview__row"><div><small>Titolare</small><span>Giulia Ferri</span></div><div><small>Scade</small><span>08/28</span></div></div></div></div><div class="ds-options"><label class="ds-ocard"><input type="radio" class="ds-radio" checked><span class="ds-ocard__body"><b class="t-card-title">Visa che finisce con 4242</b></span><span class="ds-cardbrand is-known">Visa</span></label></div>'); btn.innerHTML = ic("lock") + " Paga € 42,90"; await wait(1500); },
        async function () { btn.classList.add("is-loading"); btn.textContent = "Ti porto al pagamento…"; await wait(1500); },
        async function () { stepTo(3, "Conferma"); bar.hidden = true; host.classList.add("done"); await swap('<div class="ds-moment fw-moment"><div class="ds-result__art ds-result__art--ok">' + ic("check") + '</div><h3 class="t-title-page">Ci sei!</h3><p class="t-body">Arriva domani entro le 13. Ti scriviamo quando parte.</p><div class="ds-paper ds-ticket" style="--cut:62%"><span class="t-label">Ordine</span><b class="t-title-section">Tazza in gres · 2 pezzi</b><div class="ds-ticket__grid"><div><span class="t-label">Totale</span><div class="t-body-strong tnum">€ 42,90</div></div><div><span class="t-label">Arriva</span><div class="t-body-strong">Ven 28</div></div></div><hr class="ds-ticket__cut"><b class="t-code">ORD-48213-QX</b></div></div>'); await wait(3600); },
      ]);
    });
  }

  // ---------- campi ----------
  function formDemo() {
    var host = $("#d-form"); if (!host) return;
    host.innerHTML = '<div class="fm"><div class="ds-cardpreview fm-card"><div class="fw-cp-top"><span class="ds-cardpreview__chip"></span><b id="fm-brand">LUMEN</b></div><div class="ds-cardpreview__num" id="fm-num">•••• •••• •••• ••••</div><div class="ds-cardpreview__row"><div><small>Titolare</small><span>Giulia Ferri</span></div><div><small>Scade</small><span id="fm-exp">MM/AA</span></div></div></div>' +
      '<div class="ds-fields"><div class="ds-field"><label class="ds-field__label" for="fm-cn">Numero della carta</label><div class="ds-control" id="fm-cc"><input id="fm-cn" inputmode="numeric" autocomplete="off" readonly tabindex="-1" placeholder="1234 1234 1234 1234"><span class="ds-control__end"><span class="ds-cardbrand" id="fm-cb">····</span></span></div></div>' +
      '<div class="ds-fields ds-fields--2"><div class="ds-field"><label class="ds-field__label" for="fm-ce">Scadenza</label><div class="ds-control"><input id="fm-ce" readonly tabindex="-1" placeholder="MM/AA"></div></div><div class="ds-field"><label class="ds-field__label" for="fm-am">Importo</label><div class="ds-control"><span class="ds-control__affix">€</span><input id="fm-am" readonly tabindex="-1" placeholder="0,00" class="tnum"></div></div></div>' +
      '<div class="ds-field"><label class="ds-field__label" for="fm-ib">IBAN</label><div class="ds-control" id="fm-ic"><input id="fm-ib" readonly tabindex="-1" placeholder="IT00 X000 0000 0000 0000 0000 000"></div><span class="ds-field__help t-meta" id="fm-ih">Lo controlliamo mentre scrivi</span></div></div></div>';
    var F = window.Lumen && Lumen.format;
    var cn = $("#fm-cn", host), ce = $("#fm-ce", host), am = $("#fm-am", host), ib = $("#fm-ib", host);
    async function typeInto(inp, raw, fmt, after) { var v = ""; for (var i = 0; i < raw.length; i++) { v += raw[i]; inp.value = fmt ? fmt(v) : v; after && after(inp.value); if (!RM) await wait(70); } }
    whenVisible(host, function (vis) {
      loop(vis, [
        async function () { [cn, ce, am, ib].forEach(function (x) { x.value = ""; }); $("#fm-num", host).textContent = "•••• •••• •••• ••••"; $("#fm-exp", host).textContent = "MM/AA"; $("#fm-cb", host).textContent = "····"; $("#fm-cb", host).classList.remove("is-known"); $("#fm-cc", host).classList.remove("is-ok"); $("#fm-ic", host).classList.remove("is-ok"); $("#fm-ih", host).textContent = "Lo controlliamo mentre scrivi"; $("#fm-brand", host).textContent = "LUMEN"; await wait(700); },
        async function () { await typeInto(cn, "4242424242424242", F && F.card, function (v) { $("#fm-num", host).textContent = v.padEnd(19, "•"); var br = Lumen.cardBrand(v); if (br) { $("#fm-cb", host).textContent = br === "visa" ? "Visa" : br; $("#fm-cb", host).classList.add("is-known"); $("#fm-brand", host).textContent = br.toUpperCase(); } }); $("#fm-cc", host).classList.add("is-ok"); await wait(400); },
        async function () { await typeInto(ce, "0828", F && F.expiry, function (v) { $("#fm-exp", host).textContent = v || "MM/AA"; }); await wait(300); },
        async function () { await typeInto(am, "124000", function (v) { return F && F.amount ? F.amount(v) : v; }); await wait(300); },
        async function () { await typeInto(ib, "it60x0542811101000000123456", F && F.iban); if (window.Lumen && Lumen.check && Lumen.check.iban && Lumen.check.iban(ib.value)) { $("#fm-ic", host).classList.add("is-ok"); $("#fm-ih", host).textContent = "IBAN valido · Banca Popolare"; } await wait(3200); },
      ]);
    });
  }

  // ---------- illustrazioni ----------
  function illDemo() {
    var host = $("#d-ill"); if (!host || !window.Lumen) return;
    var SETS = [["search-empty", "Nessun risultato", "Prova un altro orario"], ["payment-ok", "Pagato: € 45,00", "La ricevuta è nella tua email"], ["mail-sent", "Controlla la posta", "Il link vale 30 minuti"], ["cart-empty", "Carrello vuoto", "Scopri il catalogo"], ["order-shipped", "Ordine spedito", "Arriva giovedì"], ["all-done", "Tutto fatto", "Hai chiuso tutto"], ["offline", "Sei offline", "I biglietti restano leggibili"], ["booking-ok", "Prenotato", "Ci vediamo venerdì"], ["code-sent", "Codice inviato", "Scade tra 10 minuti"], ["tickets-empty", "Nessun biglietto", "Compaiono qui"], ["notifications-empty", "Nessuna notifica", "Sei in pari"], ["plan-upgrade", "Nel piano Pro", "Provalo 14 giorni"]];
    host.innerHTML = '<div class="ills">' + SETS.slice(0, 6).map(function (s, i) { return '<div class="ds-glass ill-t" data-k="' + i + '"><div data-ill="' + s[0] + '" data-size="96"></div><b>' + s[1] + '</b><span class="t-meta">' + s[2] + "</span></div>"; }).join("") + "</div>";
    Lumen.ill.mount(host);
    whenVisible(host, function (vis) {
      if (RM) return; var next = 6, k = 0, tiles = host.querySelectorAll(".ill-t");
      setInterval(function () {
        if (!vis.on || document.hidden) return;
        var t = tiles[k % tiles.length], s = SETS[next % SETS.length]; k += 1; next += 1;
        t.classList.add("out");
        setTimeout(function () { t.innerHTML = '<div data-ill="' + s[0] + '" data-size="96"></div><b>' + s[1] + '</b><span class="t-meta">' + s[2] + "</span>"; Lumen.ill.mount(t); t.classList.remove("out"); }, 300);
      }, 2200);
    });
  }

  // ---------- attese ----------
  function waitDemo() {
    var host = $("#d-wait"); if (!host) return;
    host.innerHTML = '<div class="wt"><div class="ds-glass wt-orb"><span class="ds-orb ds-orb--lg" role="status" aria-label="Caricamento"><span class="ds-orb__core"></span></span><b class="t-num-total tnum">€ 45,00</b><span class="t-body-strong" id="wt-m">Registro il pagamento</span><span class="t-meta" id="wt-s">Non chiudere l\'app</span></div>' +
      '<div class="ds-glass ds-list wt-list" id="wt-l"></div><div class="ds-glass wt-prog"><div class="ds-progress"><div class="ds-field__row"><span class="t-body-strong">Carico le foto</span><span class="t-meta tnum" id="wt-p">0%</span></div><div class="ds-progress__track"><div class="ds-progress__bar" id="wt-b" style="--p:0%"></div></div></div></div></div>';
    var list = $("#wt-l", host);
    var SK = '<div class="ds-item"><span class="ds-skel ds-skel--glass" style="width:40px;height:40px;border-radius:12px"></span><div class="ds-item__body"><span class="ds-skel ds-skel--glass" style="width:62%;height:14px"></span><span class="ds-skel ds-skel--glass" style="width:38%;height:12px"></span></div></div>';
    var FULL = [["dumbbell", "Pilates", "Oggi · 18:00", "ok", "Confermata"], ["leaf", "Yoga", "Ven 28 · 18:30", "warn", "In attesa"]].map(function (r) { return '<div class="ds-item wt-in"><span class="ds-tile">' + ic(r[0]) + '</span><div class="ds-item__body"><b class="t-card-title">' + r[1] + '</b><span class="t-meta">' + r[2] + '</span></div><span class="ds-status ds-status--' + r[3] + '">' + r[4] + "</span></div>"; }).join("");
    var MSG = [["Registro il pagamento", "Non chiudere l'app"], ["Parlo con la tua banca", "Di solito bastano pochi secondi"], ["Ci vuole più del solito", "Restiamo in attesa, non ti addebitiamo due volte"]];
    whenVisible(host, function (vis) {
      var p = 0, m = 0;
      loop(vis, [
        async function () { list.innerHTML = SK + SK; await wait(1800); list.innerHTML = FULL; await wait(2600); },
      ]);
      if (RM) return;
      setInterval(function () { if (!vis.on || document.hidden) return; p = p >= 100 ? 0 : Math.min(100, p + 7 + Math.round(Math.random() * 9)); $("#wt-b", host).style.setProperty("--p", p + "%"); $("#wt-p", host).textContent = p + "%"; }, 420);
      setInterval(function () { if (!vis.on || document.hidden) return; m = (m + 1) % MSG.length; $("#wt-m", host).textContent = MSG[m][0]; $("#wt-s", host).textContent = MSG[m][1]; }, 2600);
    });
  }

  // ---------- grafici ----------
  function chartDemo() {
    var host = $("#d-chart"); if (!host || !window.Lumen) return;
    host.innerHTML = '<div class="ch"><div class="ds-chart ch-line"><div class="ds-chart__head"><div><span class="t-label">Prenotazioni</span><div class="ds-chart__value tnum">3.842</div><span class="ds-chart__delta">+18% sullo stesso periodo</span></div><div class="ds-legend"><span><i class="is-line" style="--c:var(--chart-1)"></i>Novembre</span><span><i class="is-line" style="--c:var(--ink-faint)"></i>Ottobre</span></div></div><div id="ch-l"></div></div><div class="ch-row"><div class="ch-d" id="ch-d"></div><div class="ds-legend ch-leg"><span><i style="--c:var(--chart-1)"></i>Carta<b>54%</b></span><span><i style="--c:var(--chart-2)"></i>Wallet<b>28%</b></span><span><i style="--c:var(--chart-4)"></i>Bonifico<b>11%</b></span><span><i style="--c:var(--chart-6)"></i>Contanti<b>7%</b></span></div></div></div>';
    whenVisible(host, function () {
      var L = []; for (var i = 0; i < 30; i++) L.push(i === 0 ? "1 nov" : i === 14 ? "15 nov" : i === 29 ? "30 nov" : "");
      var a = [80, 92, 88, 104, 118, 112, 130, 126, 140, 152, 148, 166, 160, 178, 174, 190, 186, 204, 214, 210, 226, 236, 230, 248, 260, 252, 272, 280, 292, 306];
      Lumen.chart.line($("#ch-l", host), { labels: L, series: [{ data: a.map(function (v) { return Math.round(v * 0.8 - 4); }), color: "var(--ink-faint)", dash: true }, { data: a, color: 1, area: true }], height: 200, marker: true, cursor: true, xTicks: 3 });
      Lumen.chart.donut($("#ch-d", host), { data: [{ name: "Carta", value: 54, color: 1 }, { name: "Wallet", value: 28, color: 2 }, { name: "Bonifico", value: 11, color: 4 }, { name: "Contanti", value: 7, color: 6 }], value: "2.318", label: "pagamenti" });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    install(); stage(); marquee(); aiDemo(); colorDemo(); glassDemo(); flowDemo(); formDemo(); illDemo(); waitDemo(); chartDemo();
    if (window.Lumen) Lumen.enhance(document);
  });
})();
