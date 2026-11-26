// Dentro ogni riquadro live: riceve tema e primario dal sito, comunica l'altezza.
(function () {
  var d = document.documentElement, P = { theme: d.getAttribute("data-theme") || "dark", p: null };
  function apply() {
    d.setAttribute("data-theme", P.theme);
    d.removeAttribute("style");
    if (P.p && P.p.toUpperCase() !== "#C0202C" && window.Lumen && Lumen.recolor) Lumen.recolor(P.p, { target: d, mode: P.theme });
  }
  var q = new URLSearchParams(location.search); if (q.get("p")) P.p = "#" + q.get("p").replace("#", "");
  addEventListener("message", function (e) {
    var m = e.data && e.data.lumen; if (!m) return;
    if (m.theme) P.theme = m.theme;
    if (m.p) P.p = m.p;
    apply();
  });
  function send() { try { parent.postMessage({ lumenH: d.scrollHeight, id: location.pathname }, "*"); } catch (e) {} }
  document.addEventListener("DOMContentLoaded", function () { if (P.p) apply(); });
  addEventListener("load", function () {
    send(); setTimeout(send, 300); setTimeout(send, 1200);
    if (window.ResizeObserver) new ResizeObserver(send).observe(document.body);
  });
})();
