// Costruisce il sito di Lumen leggendo i file della repo.
// Uso: node build.mjs [cartella-di-uscita]   (di serie: dist)
// Fonti: ../tokens.css, ../components/<Nome>/{preview.html,README.md}, ../components/bundle.*,
//        ../assets/Logo/*.svg, ../README.md, ../default.md, ../pattern.md, ../adattare.md, ../confronto.md
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as prettier from "prettier";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, process.env.LUMEN_ROOT || "..");
const OUT = path.resolve(HERE, process.argv[2] || "dist");
const SRC = path.join(HERE, "src");
const COMP = path.join(ROOT, "components");
const SITE_URL = (process.env.SITE_URL || "https://lumen-ds.pages.dev").replace(/\/$/, "");
const SKIP = new Set(["Cover"]);
const GROUP_ORDER = ["Fondamenta", "Azioni", "Campi", "Scelte e percorsi", "Date e ore", "Navigazione", "Intestazioni e sezioni", "Carte", "Sovrapposti", "Feedback", "Dati", "Grafici", "Account e impostazioni", "Pagine", "Illustrazioni", "Attese"];

const read = (p) => fs.readFileSync(p, "utf8");
const write = (p, s) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
const copy = (a, b) => { fs.mkdirSync(path.dirname(b), { recursive: true }); fs.copyFileSync(a, b); };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// ---------- markdown minimo ----------
function inline(s) {
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
  s = esc(s)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*\w])\*([^*\s][^*]*)\*(?!\w)/g, "$1<em>$2</em>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`)
    .replace(/(^|[\s(])(https:\/\/[^\s<)]+)/g, (_, a, u) => `${a}<a href="${u}" target="_blank" rel="noopener">${u.replace(/^https:\/\//, "")}</a>`);
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[+i])}</code>`);
}
function md(text) {
  const L = text.replace(/\r/g, "").split("\n"); const out = []; let i = 0;
  const isItem = (l) => /^\s*([-*]|\d+\.)\s+/.test(l);
  while (i < L.length) {
    const l = L[i];
    if (!l.trim()) { i++; continue; }
    if (/^\s*<(p|picture|source|img|\/p|\/picture)\b/.test(l)) { i++; continue; } // intestazione HTML del README
    if (/^---+\s*$/.test(l)) { out.push("<hr>"); i++; continue; }
    if (/^```/.test(l)) { const lang = l.slice(3).trim(); const b = []; i++; while (i < L.length && !/^```/.test(L[i])) b.push(L[i++]); i++; out.push(`<pre class="code"><code data-lang="${esc(lang)}">${esc(b.join("\n"))}</code></pre>`); continue; }
    let m = l.match(/^(#{1,6})\s+(.*)/);
    if (m) { const lv = Math.min(m[1].length + 1, 4); const t = m[2].replace(/\s*#+\s*$/, ""); out.push(`<h${lv} id="${slug(t)}">${inline(t)}</h${lv}>`); i++; continue; }
    if (/^\s*\|/.test(l)) {
      const rows = []; while (i < L.length && /^\s*\|/.test(L[i])) rows.push(L[i++]);
      const cells = rows.map((r) => r.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|")));
      const body = cells.filter((r) => !r.every((c) => /^:?-{2,}:?$/.test(c || "--")));
      if (body.length) out.push(`<div class="tw"><table><thead><tr>${body[0].map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${body.slice(1).map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
      continue;
    }
    if (isItem(l)) {
      const ordered = /^\s*\d+\./.test(l); const items = [];
      while (i < L.length && (isItem(L[i]) || (/^\s{2,}\S/.test(L[i]) && items.length))) {
        if (isItem(L[i]) && !/^\s{2,}/.test(L[i])) items.push(L[i].replace(/^\s*([-*]|\d+\.)\s+/, ""));
        else items[items.length - 1] += "\n" + L[i].replace(/^\s{2,4}/, "");
        i++;
      }
      out.push(`<${ordered ? "ol" : "ul"}>${items.map((t) => { const [h, ...r] = t.split("\n"); return `<li>${inline(h)}${r.length ? md(r.join("\n")) : ""}</li>`; }).join("")}</${ordered ? "ol" : "ul"}>`);
      continue;
    }
    if (/^>\s?/.test(l)) { const b = []; while (i < L.length && /^>\s?/.test(L[i])) b.push(L[i++].replace(/^>\s?/, "")); out.push(`<blockquote>${md(b.join("\n"))}</blockquote>`); continue; }
    const p = []; while (i < L.length && L[i].trim() && !/^(#{1,6}\s|```|\s*\||>|---+\s*$)/.test(L[i]) && !isItem(L[i])) p.push(L[i++].trim());
    out.push(`<p>${inline(p.join(" "))}</p>`);
  }
  return out.join("\n");
}
function slug(t) { return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
function splitDoc(text) {
  const lines = text.replace(/\r/g, "").split("\n");
  let title = ""; if (/^#\s/.test(lines[0])) title = lines.shift().replace(/^#\s+/, "").trim();
  const rest = lines.join("\n").trim();
  const firstPara = rest.split(/\n\s*\n/)[0] || "";
  const lead = /^[#|\-*`><]/.test(firstPara) ? "" : firstPara.replace(/\s+/g, " ").trim();
  return { title, lead, body: lead ? rest.slice(rest.indexOf(firstPara) + firstPara.length).trim() : rest };
}

// ---------- anteprime ----------
const bodyOf = (html) => { const m = html.match(/<body[^>]*>([\s\S]*?)<\/body>/); return m ? m[1] : html; };
async function codeOf(html) {
  let b = bodyOf(html);
  const scripts = [...b.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1].replace(/^\s*Lumen\.boot\(\);\s*/, "").trim()).filter(Boolean);
  b = b.replace(/<script>[\s\S]*?<\/script>/g, "").trim();
  // la radice dell'anteprima (.ds ds-backdrop p) diventa quella del progetto
  b = b.replace(/^<div class="ds ds-backdrop p"[^>]*>/, '<div class="ds ds-backdrop">');
  b = b.replace(/ class="([^"]*)"/g, (_, c) => { const k = c.split(/\s+/).filter((x) => x && !/^(p|p-[\w-]+|pg-scroll)$/.test(x)); return k.length ? ` class="${k.join(" ")}"` : ""; });
  let code = b;
  try { code = await prettier.format(b, { parser: "html", printWidth: 100, htmlWhitespaceSensitivity: "ignore" }); } catch { /* lascia com'è */ }
  if (scripts.length) {
    let js = scripts.join("\n\n");
    try { js = await prettier.format(js, { parser: "babel", printWidth: 100 }); } catch { /* lascia */ }
    code = code.trim() + "\n\n<script>\n" + js.trim().replace(/^/gm, "  ") + "\n</script>\n";
  }
  return code.trim() + "\n";
}

async function main() {
  fs.rmSync(OUT, { recursive: true, force: true });
  const A = path.join(OUT, "assets");
  copy(path.join(ROOT, "tokens.css"), path.join(A, "lumen/tokens.css"));
  copy(path.join(COMP, "bundle.css"), path.join(A, "lumen/bundle.css"));
  copy(path.join(COMP, "bundle.js"), path.join(A, "lumen/bundle.js"));
  const logoDir = path.join(ROOT, "assets/Logo");
  for (const f of fs.readdirSync(logoDir).filter((f) => f.endsWith(".svg"))) copy(path.join(logoDir, f), path.join(A, "logo", f));
  fs.cpSync(path.join(SRC, "assets"), A, { recursive: true });

  const names = fs.readdirSync(COMP).filter((d) => !SKIP.has(d) && fs.statSync(path.join(COMP, d)).isDirectory()).sort();
  const missing = names.filter((n) => !fs.existsSync(path.join(COMP, n, "preview.html")) || !fs.existsSync(path.join(COMP, n, "README.md")));
  if (missing.length) { console.error("Manca README.md o preview.html in: " + missing.join(", ")); process.exit(1); }

  const comps = [];
  for (const n of names) {
    const html = read(path.join(COMP, n, "preview.html"));
    const head = html.match(/^\s*<!--\s*@dsCard([^>]*)-->/); const meta = head ? head[1] : "";
    const group = (meta.match(/group="([^"]+)"/) || [])[1] || "Altro";
    const height = +((meta.match(/height=(\d+)/) || [])[1] || 320);
    const doc = splitDoc(read(path.join(COMP, n, "README.md")));
    comps.push({ name: n, group, height, title: doc.title || n, lead: doc.lead, html: md(doc.body), code: await codeOf(html) });
    // riquadro live
    let f = html.replace(/^\s*<!--\s*@dsCard[^>]*-->\s*/, "");
    const inject = `<meta name="viewport" content="width=device-width,initial-scale=1"><script>(function(){var q=new URLSearchParams(location.search);document.documentElement.setAttribute('data-theme',q.get('theme')==='light'?'light':'dark')})()</script><link rel="stylesheet" href="../assets/lumen/tokens.css"><link rel="stylesheet" href="../assets/lumen/bundle.css"><style>html,body{background:var(--ground);color:var(--ink);font-family:var(--font-sans);margin:0}</style><script src="../assets/lumen/bundle.js"></script><script src="../assets/frame.js"></script>`;
    f = /<head[^>]*>/.test(f) ? f.replace(/<head[^>]*>/, (h) => h + inject) : inject + f;
    write(path.join(OUT, "frame", n + ".html"), f);
  }
  comps.sort((a, b) => (GROUP_ORDER.indexOf(a.group) + 1 || 99) - (GROUP_ORDER.indexOf(b.group) + 1 || 99) || a.name.localeCompare(b.name));

  // pagine di testo
  const pageDoc = (file, id, label) => { const d = splitDoc(read(path.join(ROOT, file))); return { id, label, lead: d.lead, html: md(d.body) }; };
  const readme = read(path.join(ROOT, "README.md"));
  const guide = readme.split(/\n## Guida\s*\n/)[1] || readme;
  const g = splitDoc(guide);
  const ai = (readme.match(/\n## Costruire con Claude o un'altra AI\s*\n([\s\S]*?)\n---\s*\n/) || [])[1] || "";
  const pages = [
    { id: "introduzione", label: "Introduzione", lead: g.lead, html: md(g.body) },
    { id: "installazione", label: "Installazione", lead: "Lumen si prende dalla repo su GitHub: cloni, copi tre file nel progetto e le ricette sono pronte.", html: md(read(path.join(SRC, "installazione.md"))) },
    { id: "colore", label: "Colore e temi", lead: "Scuro e chiaro sono di serie. Tutti i colori nascono da uno solo: il primario.", html: md(read(path.join(SRC, "colore.md"))), special: "colore" },
    { id: "ai", label: "Costruire con l'AI", lead: "Nella repo ci sono le istruzioni per Claude e le altre AI: costruiscono con Lumen come Lumen è pensato, e ti fermano prima dell'errore.", html: md(ai) },
    pageDoc("default.md", "regole", "Regole di default"),
    pageDoc("pattern.md", "pattern", "Pattern di pagina"),
    pageDoc("adattare.md", "adattare", "Adattare a un progetto"),
    pageDoc("confronto.md", "confronto", "Confronto"),
  ];
  const groups = GROUP_ORDER.filter((x) => comps.some((c) => c.group === x)).concat([...new Set(comps.map((c) => c.group))].filter((x) => !GROUP_ORDER.includes(x)));
  write(path.join(A, "docs-data.js"), "window.LUMEN_DOCS=" + JSON.stringify({ pages, comps, groups }) + ";");

  const N = comps.length;
  const META = {
    home: { url: SITE_URL + "/", title: "Lumen · Design system con la luce del brand", desc: `Vetro, luce e un solo colore che decide tutto il resto. ${N} componenti in CSS, 68 illustrazioni animate, 38 attese, temi scuro e chiaro calcolati in OKLCH.` },
    docs: { url: SITE_URL + "/docs", title: "Documentazione · Lumen", desc: `Guida, componenti dal vivo con il markup, icone, illustrazioni e generatore dei colori di Lumen: ${N} componenti pronti da usare.` },
  };
  const meta = (k) => { const m = META[k]; return [
    `<meta name="description" content="${esc(m.desc)}">`,
    `<link rel="canonical" href="${m.url}">`,
    `<meta name="theme-color" content="#130908">`,
    `<link rel="icon" href="assets/logo/simbolo.svg" type="image/svg+xml">`,
    `<link rel="icon" href="assets/favicon-32.png" sizes="32x32" type="image/png">`,
    `<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">`,
    `<link rel="manifest" href="site.webmanifest">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="Lumen">`,
    `<meta property="og:locale" content="it_IT">`,
    `<meta property="og:url" content="${m.url}">`,
    `<meta property="og:title" content="${esc(m.title)}">`,
    `<meta property="og:description" content="${esc(m.desc)}">`,
    `<meta property="og:image" content="${SITE_URL}/assets/og.jpg">`,
    `<meta property="og:image:secure_url" content="${SITE_URL}/assets/og.jpg">`,
    `<meta property="og:image:type" content="image/jpeg">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="Lumen: dai carattere al prodotto, da un solo colore">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(m.title)}">`,
    `<meta name="twitter:description" content="${esc(m.desc)}">`,
    `<meta name="twitter:image" content="${SITE_URL}/assets/og.jpg">`,
  ].join("\n"); };
  for (const f of ["index.html", "docs.html"]) write(path.join(OUT, f), read(path.join(SRC, f)).replace(/\{\{COMPS\}\}/g, N).replace(/\{\{META:(\w+)\}\}/g, (_, k) => meta(k)));
  write(path.join(OUT, "site.webmanifest"), JSON.stringify({ name: "Lumen Design System", short_name: "Lumen", start_url: "./", display: "standalone", background_color: "#130908", theme_color: "#C0202C", icons: [{ src: "assets/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "assets/icon-512.png", sizes: "512x512", type: "image/png" }] }, null, 2));
  write(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);
  write(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE_URL}/</loc></url><url><loc>${SITE_URL}/docs</loc></url></urlset>\n`);
  console.log(`Fatto: ${comps.length} componenti, ${pages.length} pagine → ${path.relative(process.cwd(), OUT) || OUT}`);
}
main();
