// Tema, colore e piccoli aiuti comuni a landing e documentazione.
(function () {
  var d = document.documentElement;
  d.classList.add("js");
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  // icone che il set di Lumen non ha: tratto Lucide
  var EXTRA = {
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    panel: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
    monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',
    smartphone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
    bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',
    palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    shapes: '<path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z"/><rect x="3" y="14" width="7" height="7" rx="1"/><circle cx="17.5" cy="17.5" r="3.5"/>',
    sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4M22 5h-4"/>',
    loader: '<path d="M12 2v4M16.2 7.8l2.9-2.9M18 12h4M16.2 16.2l2.9 2.9M12 18v4M4.9 19.1l2.9-2.9M2 12h4M4.9 4.9l2.9 2.9"/>',
    "shield-check": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    "message-question": '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',
    "git-commit": '<circle cx="12" cy="12" r="3"/><path d="M3 12h6M15 12h6"/>',
    "text-cursor": '<path d="M5 4h1a3 3 0 0 1 3 3 3 3 0 0 1 3-3h1M13 20h-1a3 3 0 0 1-3-3 3 3 0 0 1-3 3H5M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7M9 7v10"/>',
    "layout": '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
  };
  var S = (window.SITE = {
    theme: get("lumen-theme") || "dark",
    PRIMARY: "#C0202C", // il sito resta sempre nel cremisi di Lumen
    listeners: [],
    on: function (fn) { S.listeners.push(fn); },
    emit: function () { S.listeners.forEach(function (f) { f(S); }); },
    setTheme: function (t) { S.theme = t; d.setAttribute("data-theme", t); set("lumen-theme", t); S.emit(); },
    icon: function (name, size) {
      size = size || 18;
      if (EXTRA[name]) return '<svg class="si" viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + EXTRA[name] + "</svg>";
      return '<svg class="i si" width="' + size + '" height="' + size + '" style="width:' + size + "px;height:" + size + 'px" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
    },
    copy: function (text, done) {
      function fallback() { var t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); } catch (e) {} t.remove(); done && done(); }
      try { navigator.clipboard.writeText(text).then(function () { done && done(); }, fallback); } catch (e) { fallback(); }
    },
    toast: function (msg) {
      var t = document.querySelector(".site-toast");
      if (!t) { t = document.createElement("div"); t.className = "site-toast ds-toast ds-toast--ok ds-glass--thick"; t.setAttribute("role", "status"); document.body.appendChild(t); }
      t.innerHTML = S.icon("check", 18) + "<span></span>"; t.querySelector("span").textContent = msg;
      t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("on"); }, 1800);
    },
    // primari di prova: tinte diverse, stessa energia
    PRIMARIES: [["#C0202C", "Cremisi"], ["#2563EB", "Blu"], ["#7C3AED", "Viola"], ["#DB2777", "Rosa"], ["#EA580C", "Arancio"], ["#059669", "Smeraldo"], ["#0D9488", "Petrolio"], ["#CA8A04", "Ocra"]],
    // tinta 0–359 → esadecimale (OKLCH con luminosità e croma del cremisi, ridotte finché il colore sta nello schermo)
    hueHex: function (h) {
      function conv(L, C) {
        var r = h * Math.PI / 180, a = C * Math.cos(r), b = C * Math.sin(r);
        var l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3), m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3), s = Math.pow(L - 0.0894841775 * a - 1.291485548 * b, 3);
        var rgb = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
        if (rgb.some(function (x) { return x < -0.001 || x > 1.001; })) return null;
        return "#" + rgb.map(function (x) { x = Math.min(1, Math.max(0, x)); x = x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055; return ("0" + Math.round(x * 255).toString(16)).slice(-2); }).join("").toUpperCase();
      }
      for (var C = 0.2; C > 0; C -= 0.01) { var x = conv(0.55, C); if (x) return x; }
      return "#888888";
    },
  });
  d.setAttribute("data-theme", S.theme);
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-i]").forEach(function (el) { el.outerHTML = S.icon(el.getAttribute("data-i"), +el.getAttribute("data-s") || 18); });
    var tb = document.getElementById("theme-btn");
    function paint() { if (tb) { tb.innerHTML = S.icon(S.theme === "dark" ? "sun" : "moon", 20); tb.setAttribute("aria-label", S.theme === "dark" ? "Passa al tema chiaro" : "Passa al tema scuro"); } }
    if (tb) tb.addEventListener("click", function () { S.setTheme(S.theme === "dark" ? "light" : "dark"); });
    S.on(paint); paint();
    var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" }) : null;
    document.querySelectorAll(".rv").forEach(function (el) { io ? io.observe(el) : el.classList.add("on"); });
  });
})();
