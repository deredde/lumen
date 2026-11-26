/* Lumen · bundle.js — generatore di palette (window.__lumenPalette) + window.Lumen. Nessuna dipendenza. */
(function () {
'use strict';
// palette.js — algoritmo colore del design system.
// Un solo input (il colore primario delle CTA) -> tutta la palette, in OKLCH, con il contrasto WCAG verificato.
// ES module senza dipendenze: gira in Node (generate.mjs) e nel browser (demo).

const VERSION = '2.0.0';

/* ------------------------------------------------------------------ */
/* 1. Conversioni di colore                                           */
/* ------------------------------------------------------------------ */

const toLin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGam = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const wrap = (h) => ((h % 360) + 360) % 360;

function oklchToLin(L, C, H) {
  const h = (H * Math.PI) / 180;
  const a = C * Math.cos(h), b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

function linToOklch(r, g, b) {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const C = Math.hypot(A, B);
  return { L, C: C < 1e-4 ? 0 : C, H: C < 1e-4 ? 0 : wrap((Math.atan2(B, A) * 180) / Math.PI) };
}

function inGamut(L, C, H) {
  const e = 1e-5;
  return oklchToLin(L, C, H).every((v) => v >= -e && v <= 1 + e);
}

/** Croma massima che resta in sRGB a quella luminosità e tinta. */
function maxChroma(L, H) {
  let lo = 0, hi = 0.4;
  for (let i = 0; i < 22; i++) {
    const mid = (lo + hi) / 2;
    if (inGamut(L, mid, H)) lo = mid; else hi = mid;
  }
  return lo;
}

/** Colore OKLCH con la croma riportata dentro sRGB (tinta e luminosità restano). */
function color(L, C, H, a = 1) {
  L = Math.min(1, Math.max(0, L));
  const c = Math.min(Math.max(0, C), maxChroma(L, wrap(H)));
  return { L, C: c, H: wrap(H), a };
}

function parseColor(input) {
  const s = String(input).trim().toLowerCase();
  let m;
  if ((m = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/))) {
    let h = m[1];
    if (h.length === 3) h = h.split('').map((x) => x + x).join('');
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
    const o = linToOklch(toLin(r), toLin(g), toLin(b));
    return color(o.L, o.C, o.H);
  }
  if ((m = s.match(/^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)/))) {
    const L = parseFloat(m[1]) / (m[2] ? 100 : 1);
    return color(L, parseFloat(m[3]), parseFloat(m[4]));
  }
  if ((m = s.match(/^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/))) {
    const o = linToOklch(...[m[1], m[2], m[3]].map((v) => toLin(parseFloat(v) / 255)));
    return color(o.L, o.C, o.H);
  }
  throw new Error(`Colore non riconosciuto: ${input} (usa #rrggbb, rgb() o oklch())`);
}

/** sRGB con gamma, 0..1 */
function rgb(c) {
  return oklchToLin(c.L, c.C, c.H).map((v) => clamp01(toGam(clamp01(v))));
}

function hex(c) {
  return '#' + rgb(c).map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
}

function css(c) {
  const a = c.a < 1 ? ` / ${+c.a.toFixed(3)}` : '';
  return `oklch(${c.L.toFixed(3)} ${c.C.toFixed(3)} ${c.C ? c.H.toFixed(1) : '0'}${a})`;
}

const lum = (rgbv) => {
  const [r, g, b] = rgbv.map(toLin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** Rapporto di contrasto WCAG 2 fra due colori sRGB (gamma). */
function ratio(a, b) {
  const la = lum(a), lb = lum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Fonde un colore con trasparenza sopra un fondo (come fa il browser, in sRGB gamma). */
function over(c, bgRgb) {
  const f = rgb(c);
  return f.map((v, i) => v * c.a + bgRgb[i] * (1 - c.a));
}

const withA = (c, a) => ({ ...c, a });

/* ------------------------------------------------------------------ */
/* 2. Ricerca della luminosità che regge il contrasto                 */
/* ------------------------------------------------------------------ */

/**
 * Parte da L0 e si sposta (verso il chiaro se dir=+1, verso lo scuro se dir=-1) finché il colore
 * ha almeno `target` di contrasto su TUTTI i fondi dati. Tinta e croma relativa restano.
 */
function fit(L0, C, H, bgs, target, dir) {
  const rel = C / Math.max(maxChroma(L0, H), 1e-6); // croma relativa: la saturazione percepita resta simile
  let L = L0;
  for (let i = 0; i < 200; i++) {
    const c = color(L, Math.min(C, rel * maxChroma(L, H)), H);
    const worst = Math.min(...bgs.map((b) => ratio(rgb(c), b)));
    if (worst >= target) return c;
    L += dir * 0.004;
    if (L > 1 || L < 0) break;
  }
  return color(dir > 0 ? 1 : 0, 0, H);
}

/** Alfa minima di un colore perché, sopra quei fondi, arrivi a `target` contro `ref`. */
function fitAlpha(c, bgs, ref, target) {
  for (let a = 0.04; a <= 1.001; a += 0.01) {
    const ok = bgs.every((b) => ratio(over(withA(c, a), b), ref(b)) >= target);
    if (ok) return withA(c, +a.toFixed(2));
  }
  return withA(c, 1);
}

const hueDist = (a, b) => Math.abs(((a - b + 540) % 360) - 180);
/** Allontana una tinta di stato da quelle già usate, se è troppo vicina. */
function separate(h, from, min) {
  let out = h;
  for (const f of from) {
    const d = hueDist(out, f);
    if (d < min) {
      const sign = ((out - f + 540) % 360) - 180 >= 0 ? 1 : -1;
      out = wrap(f + sign * min);
    }
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* 3. Configurazione di partenza                                      */
/* ------------------------------------------------------------------ */

const DEFAULTS = {
  name: 'Acme',
  primary: '#C0202C', // il cremisi delle CTA del progetto di origine
  themes: ['dark', 'light'], // il primo è quello di default
  accent: 'auto', // 'auto' oppure un colore
  inkTint: 'accent', // 'accent' | 'primary' | 'none': da quale tinta prendono calore testo e carta
  neutralChroma: 'auto', // 'auto' oppure un numero (0 = grigi puri)
  preferLightText: 0.08, // quanto si preferisce il testo chiaro sul primario (in luminosità)
  font: {
    sans: 'Inter',
    display: 'Inter',
    googleFonts: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
  },
};

const GOLD_H = 83; // oro: il colore universale del valore (premi, piano più alto)

/* ------------------------------------------------------------------ */
/* 4. Generazione                                                     */
/* ------------------------------------------------------------------ */

function generate(userCfg = {}) {
  const cfg = { ...DEFAULTS, ...userCfg, font: { ...DEFAULTS.font, ...(userCfg.font || {}) } };
  const input = parseColor(cfg.primary);
  const P = input;
  const chromatic = P.C >= 0.03;

  // --- Testo sul primario e luminosità del primario (uguale nei due temi) ---
  const LIGHT_INK = color(0.975, 0.012, P.H);
  const DARK_INK = color(0.2, Math.min(0.02, P.C * 0.15), P.H);
  const needs = (textRgb, dir) => {
    let L = P.L;
    for (let i = 0; i < 300; i++) {
      const c = color(L, P.C, P.H);
      if (ratio(rgb(c), textRgb) >= 4.5) return { c, d: Math.abs(L - P.L) };
      L += dir * 0.002;
      if (L <= 0.05 || L >= 0.99) return { c, d: 9 };
    }
    return { c: P, d: 9 };
  };
  const light = needs(rgb(LIGHT_INK), -1);
  const dark = needs(rgb(DARK_INK), +1);
  const useLight = light.d <= dark.d + cfg.preferLightText;
  const primary = useLight ? light.c : dark.c;
  const onPrimary = useLight ? LIGHT_INK : DARK_INK;
  const away = useLight ? -1 : +1; // direzione che aumenta il contrasto col suo testo

  // --- Accento: oro, oppure il complementare se il primario è già caldo-giallo ---
  let accentH, accentC = 0.105;
  if (cfg.accent !== 'auto') {
    const a = parseColor(cfg.accent);
    accentH = a.H; accentC = a.C;
  } else if (chromatic && hueDist(P.H, GOLD_H) < 40) {
    accentH = wrap(P.H + 180); accentC = 0.11;
  } else accentH = GOLD_H;

  const nC = cfg.neutralChroma === 'auto' ? (chromatic ? Math.min(0.018, P.C * 0.095) : 0) : +cfg.neutralChroma;
  const nH = P.H;
  const tintH = cfg.inkTint === 'primary' ? P.H : accentH;
  const tintC = cfg.inkTint === 'none' ? 0 : 0.02;

  // --- Stati: tinte fisse, allontanate dal primario e dall'accento quando si confondono ---
  const statusH = {
    success: separate(152, chromatic ? [P.H] : [], 24),
    warning: separate(62, chromatic ? [accentH, P.H] : [accentH], 20),
    danger: 25, // il rosso dell'errore resta rosso: si distingue dal primario per luminosità e icona
    info: separate(245, chromatic ? [P.H] : [], 24),
  };

  const themes = {};
  for (const mode of cfg.themes) themes[mode] = buildTheme(mode);

  function buildTheme(mode) {
    const D = mode === 'dark';
    const t = {};
    const up = D ? +1 : -1; // verso cui va il testo per staccarsi dai fondi

    // Fondi pieni
    t.ground = color(D ? 0.155 : 0.968, nC * (D ? 1 : 0.5), nH);
    t.base = color(D ? 0.215 : 0.99, nC * 0.45, nH);
    t['layer-1'] = color(D ? 0.25 : 0.95, nC * 0.5, nH);
    t['layer-2'] = color(D ? 0.285 : 0.928, nC * 0.55, nH);
    t['layer-3'] = color(D ? 0.32 : 0.905, nC * 0.6, nH);
    const G = rgb(t.ground);

    // Vetro
    t['glass-thin-top'] = color(D ? 0.335 : 0.995, nC * 0.6, nH, D ? 0.72 : 0.7);
    t['glass-thin-bottom'] = color(D ? 0.258 : 0.975, nC * 0.4, nH, D ? 0.76 : 0.76);
    t['glass-thick-top'] = color(D ? 0.31 : 0.998, nC * 0.55, nH, D ? 0.82 : 0.84);
    t['glass-thick-bottom'] = color(D ? 0.245 : 0.98, nC * 0.4, nH, D ? 0.88 : 0.9);
    t['glass-solid'] = color(D ? 0.278 : 0.985, nC * 0.5, nH);

    // Superfici su cui si legge il testo (i vetri si fondono sopra il fondo)
    const glassThin = over(t['glass-thin-bottom'], over(t['glass-thin-top'], G));
    const glassThick = over(t['glass-thick-bottom'], over(t['glass-thick-top'], G));
    const SURF = {
      ground: G, base: rgb(t.base), 'layer-1': rgb(t['layer-1']), 'layer-2': rgb(t['layer-2']),
      'layer-3': rgb(t['layer-3']), 'glass-thin': glassThin, 'glass-thick': glassThick, 'glass-solid': rgb(t['glass-solid']),
    };
    const S = Object.values(SURF);

    // Testo
    t.ink = fit(D ? 0.955 : 0.2, tintC, tintH, S, 7, up);
    t['ink-muted'] = fit(D ? 0.74 : 0.46, tintC * 0.9, tintH, S, 4.6, up);
    t['ink-faint'] = color(D ? 0.58 : 0.64, tintC * 0.6, tintH); // solo segnaposto e disabilitato
    t['ink-accent'] = fit(D ? 0.87 : 0.45, D ? 0.06 : 0.09, accentH, S, 4.5, up); // link, focus, etichette calde

    // Linee e piani dentro il vetro
    const inkA = (a) => withA(t.ink, a);
    t['fill-well'] = D ? color(0.14, 0, 0, 0.28) : color(0.2, nC * 0.3, nH, 0.045);
    t['fill-raised'] = inkA(D ? 0.06 : 0.04);
    t['fill-hover'] = inkA(D ? 0.1 : 0.07);
    t['fill-selected'] = inkA(D ? 0.14 : 0.1);
    t.line = inkA(D ? 0.09 : 0.1);
    t['line-subtle'] = inkA(D ? 0.16 : 0.16);
    const wells = S.map((b) => over(t['fill-well'], b));
    t['line-control'] = fitAlpha(t.ink, wells, (b) => b, 3); // bordo dei campi: 3:1 sul pozzetto

    // Primario (uguale nei due temi) e derivati
    t.primary = primary;
    t['primary-hi'] = color(primary.L - away * 0.065, primary.C * 1.03, primary.H - 2);
    t['primary-lo'] = color(primary.L + away * 0.06, primary.C * 0.92, primary.H + 1);
    t['primary-deep'] = color(primary.L + away * 0.085, primary.C * 0.84, primary.H);
    t['on-primary'] = onPrimary;
    t['primary-soft'] = withA(primary, D ? 0.18 : 0.12);
    t['primary-text'] = fit(primary.L, primary.C, primary.H, S, 4.5, up); // primario usabile come testo
    t.focus = t['ink-accent'];

    // Accento
    t.accent = fit(D ? 0.78 : 0.5, accentC, accentH, S, D ? 5 : 4.5, up); // testo e icone di valore
    t['accent-fill'] = color(0.78, accentC, accentH); // riempimenti (uguale nei temi)
    t['accent-hi'] = color(0.88, accentC * 0.78, accentH + 3);
    t['accent-lo'] = color(0.585, accentC * 0.94, accentH - 5);
    t['on-accent'] = color(0.2, nC * 0.4, nH);
    t['accent-soft'] = withA(t['accent-fill'], D ? 0.16 : 0.22);

    // Luce del brand (fondi dei momenti, aloni)
    t['glow-dark'] = color(0.16, Math.min(0.03, P.C * 0.13), P.H - 4);
    t['glow-mid'] = color(0.44, Math.max(0.02, P.C * 0.87), P.H + 5);
    t['glow-hot'] = color(0.58, Math.max(0.02, P.C * 1.03), P.H + 8);
    t['glass-brand-top'] = withA(t['glow-mid'], 0.86);
    t['glass-brand-bottom'] = color(0.25, Math.max(0.01, P.C * 0.39), P.H + 2, 0.92);
    t['on-brand'] = LIGHT_INK; // sul vetro di brand il testo è sempre chiaro
    // Atmosfera dietro le pagine e le intestazioni senza immagine: luce del brand nello scuro, velatura chiara nel chiaro
    t['wash-1'] = D ? t['glow-hot'] : color(0.82, P.C * 0.5, P.H);
    t['wash-2'] = D ? t['glow-mid'] : color(0.91, P.C * 0.28, P.H);
    t['wash-3'] = D ? t['glow-dark'] : color(0.955, P.C * 0.12, P.H);

    // Bordi del vetro
    t['edge-light'] = withA(color(0.78, accentC, accentH), D ? 0.55 : 0.6);
    t['edge-shade'] = withA(primary, D ? 0.5 : 0.35);
    t['edge-mid'] = D ? inkA(0.07) : color(1, 0, 0, 0.7);
    t.sheen = D ? color(0.975, 0.02, tintH, 0.07) : color(1, 0, 0, 0.75);

    // Veli
    t['veil-top'] = withA(t.ground, D ? 0.3 : 0.35);
    t['veil-mid'] = withA(t.ground, D ? 0.86 : 0.9);
    t.scrim = color(0.15, nC * 0.2, nH, D ? 0.42 : 0.3);

    // Carta (oggetti: ticket, ricevute, sticker): uguale nei due temi
    t.paper = color(0.945, 0.022, tintH);
    t['paper-ink'] = color(0.22, nC * 0.4, nH);
    t['paper-ink-muted'] = fit(0.52, 0.02, tintH, [rgb(t.paper)], 4.6, -1);
    t['paper-accent'] = fit(primary.L, primary.C, primary.H, [rgb(t.paper)], 7, -1); // timbro e testo di brand su carta

    // Metalli: premi e posizioni (oro, argento, bronzo), universali
    t.gold = color(0.78, 0.1, GOLD_H);
    t['gold-hi'] = color(0.88, 0.08, 87);
    t['gold-lo'] = color(0.585, 0.098, 78);
    t.silver = color(0.787, 0.013, 255);
    t['silver-hi'] = color(0.935, 0.007, 248);
    t['silver-lo'] = color(0.604, 0.016, 255);
    t.bronze = color(0.66, 0.095, 55);
    t['bronze-hi'] = color(0.78, 0.075, 62);
    t['bronze-lo'] = color(0.5, 0.085, 48);

    // Stati: testo e icone leggibili su ogni fondo, più la versione tenue per i fondi
    const ST = { success: [0.72, 0.13], warning: [0.765, 0.14], danger: [0.745, 0.135], info: [0.74, 0.11] };
    for (const [k, [l, c]] of Object.entries(ST)) {
      t[`${k}-fill`] = color(D ? l : l - 0.06, c, statusH[k]);
      t[`${k}-soft`] = withA(color(l, c, statusH[k]), D ? 0.14 : 0.16);
      const softBgs = [SURF['glass-thin'], SURF['layer-2'], SURF.ground].map((b) => over(t[`${k}-soft`], b));
      t[k] = fit(D ? l : 0.5, c, statusH[k], [...S, ...softBgs], 4.5, up);
    }
    t['on-status'] = color(0.2, nC * 0.4, nH);

    // Grafici: otto serie categoriche. Le prime cinque partono dal primario a luminosità uguale;
    // le altre tre cambiano anche luminosità, così restano distinte senza contare sulla sola tinta.
    // Ogni serie regge 3:1 su fondo, vetro e strati (sono segni grafici, non testo).
    const chartL = D ? 0.72 : 0.58;
    const chartBgs = [G, glassThin, SURF['layer-2']];
    [P.H, accentH, statusH.success, statusH.info, wrap(P.H + 300)].forEach((h, i) => {
      t[`chart-${i + 1}`] = fit(chartL, 0.13, h, chartBgs, 3, up);
    });
    const altL = D ? 0.86 : 0.45;
    [wrap(P.H + 40), wrap(accentH + 110), wrap(P.H + 200)].forEach((h, i) => {
      t[`chart-${i + 6}`] = fit(altL, 0.1, h, chartBgs, 3, up);
    });
    // Scala sequenziale (mappe di calore, intensità): dal quasi-fondo al primario pieno.
    const SEQ = D ? [0.3, 0.42, 0.54, 0.66, 0.78] : [0.93, 0.83, 0.72, 0.61, 0.5];
    const relC = P.C / Math.max(maxChroma(P.L, P.H), 1e-6);
    SEQ.forEach((L, i) => { t[`chart-seq-${i + 1}`] = color(L, Math.min(Math.max(P.C, 0.02), relC * maxChroma(L, P.H)), chromatic ? P.H : accentH); });

    // Scale tonali complete (50 → 950) per usi liberi
    const STEPS = { 50: 0.97, 100: 0.93, 200: 0.87, 300: 0.79, 400: 0.71, 500: 0.63, 600: 0.55, 700: 0.47, 800: 0.39, 900: 0.31, 950: 0.23 };
    const rel = P.C / Math.max(maxChroma(P.L, P.H), 1e-6);
    for (const [k, L] of Object.entries(STEPS)) {
      t[`primary-${k}`] = color(L, Math.min(P.C * 1.1, rel * maxChroma(L, P.H)), P.H);
      t[`neutral-${k}`] = color(L, nC * 0.8, nH);
    }

    // ---- Verifica dei contrasti ----
    const checks = [];
    const chk = (fgName, fg, bgName, bg, min, kind = 'text') => {
      const r = ratio(fg.a < 1 ? over(fg, bg.rgb) : rgb(fg), bg.rgb);
      checks.push({ fg: fgName, bg: bgName, ratio: +r.toFixed(2), min, kind, pass: r >= min - 0.005 });
    };
    const surf = Object.entries(SURF).map(([n, v]) => ({ n, rgb: v }));
    for (const s of surf) {
      chk('ink', t.ink, s.n, s, 7);
      chk('ink-muted', t['ink-muted'], s.n, s, 4.5);
      chk('ink-accent', t['ink-accent'], s.n, s, 4.5);
      chk('primary-text', t['primary-text'], s.n, s, 4.5);
      chk('accent', t.accent, s.n, s, 4.5);
      for (const k of Object.keys(ST)) chk(k, t[k], s.n, s, 4.5);
      chk('focus', t.focus, s.n, s, 3, 'ui');
    }
    for (let i = 1; i <= 8; i++) for (const [n, b] of [['ground', G], ['glass-thin', glassThin], ['layer-2', SURF['layer-2']]]) chk(`chart-${i}`, t[`chart-${i}`], n, { rgb: b }, 3, 'ui');
    chk('chart-seq-5', t['chart-seq-5'], 'ground', { rgb: G }, 3, 'ui');
    for (const s of surf) {
      const wellBg = { n: `fill-well su ${s.n}`, rgb: over(t['fill-well'], s.rgb) };
      chk('line-control', t['line-control'], wellBg.n, wellBg, 3, 'ui');
    }
    for (const k of ['primary', 'primary-lo', 'primary-deep']) chk('on-primary', onPrimary, k, { rgb: rgb(t[k]) }, 4.5);
    chk('on-primary', onPrimary, 'primary-hi (luce della sfumatura)', { rgb: rgb(t['primary-hi']) }, 3, 'ui');
    // Solo informativo: un bottone si riconosce dalla sua etichetta, ma un primario quasi uguale al fondo si perde.
    checks.push({ fg: 'primary', bg: 'ground (visibilità del bottone, informativo)', ratio: +ratio(rgb(primary), G).toFixed(2), min: 0, kind: 'info', pass: true,
      note: ratio(rgb(primary), G) < 1.6 ? 'primario quasi uguale al fondo: dare al bottone il bordo glow-primary-btn' : '' });
    chk('on-accent', t['on-accent'], 'accent-fill', { rgb: rgb(t['accent-fill']) }, 4.5);
    chk('on-brand', t['on-brand'], 'glass-brand', { rgb: over(t['glass-brand-bottom'], over(t['glass-brand-top'], G)) }, 4.5);
    chk('paper-ink', t['paper-ink'], 'paper', { rgb: rgb(t.paper) }, 7);
    chk('paper-ink-muted', t['paper-ink-muted'], 'paper', { rgb: rgb(t.paper) }, 4.5);
    chk('paper-accent', t['paper-accent'], 'paper', { rgb: rgb(t.paper) }, 4.5);
    for (const k of Object.keys(ST)) chk('on-status', t['on-status'], `${k}-fill`, { rgb: rgb(t[`${k}-fill`]) }, 4.5);
    chk('on-status', t['on-status'], 'gold', { rgb: rgb(t.gold) }, 4.5);
    for (const k of Object.keys(ST)) {
      for (const sn of ['glass-thin', 'layer-2']) {
        const bg = { rgb: over(t[`${k}-soft`], SURF[sn]) };
        chk(k, t[k], `${k}-soft su ${sn}`, bg, 4.5);
      }
    }
    return { tokens: t, checks };
  }

  const primaryAdjusted = Math.abs(primary.L - input.L) > 0.001;
  return {
    version: VERSION,
    config: cfg,
    input: { css: css(input), hex: hex(input) },
    primary: { css: css(primary), hex: hex(primary), adjusted: primaryAdjusted, onPrimary: useLight ? 'light' : 'dark' },
    accent: { hue: +accentH.toFixed(1), rule: cfg.accent !== 'auto' ? 'config' : accentH === GOLD_H ? 'gold' : 'complement' },
    statusHues: statusH,
    themes,
  };
}

/* ------------------------------------------------------------------ */
/* 5. Fondamenta non di colore (uguali per ogni progetto)             */
/* ------------------------------------------------------------------ */

const FOUNDATION = {
  space: { 1: '4px', 2: '8px', 3: '12px', 4: '16px', 6: '24px', 8: '32px', 12: '48px', 16: '64px' },
  size: {
    'tap-min': '44px', 'control-h': '48px', 'control-h-sm': '40px', 'control-h-dense': '36px', 'control-h-xl': '56px',
    'row-h': '68px', 'row-h-dense': '44px', tile: '40px', icon: '24px', 'icon-sm': '18px',
    'topbar-h': '56px', 'nav-h': '64px', 'strip-h': '44px', 'actionbar-h': '80px',
    'hero-h-phone': '220px', 'hero-h-desktop': '360px',
    'col-max': '1120px', 'flow-max': '560px', 'side-max': '360px', 'modal-w': '480px',
    'gutter-phone': '16px', 'gutter-tablet': '24px', 'gutter-desktop': '32px',
    'grid-gap-phone': '12px', 'grid-gap': '24px', 'sidebar-w': '220px', 'sidebar-rail': '72px',
  },
  breakpoint: { tablet: '600px', desktop: '1024px', wide: '1440px' },
  radius: { xs: '6px', sm: '10px', tile: '12px', btn: '14px', card: '20px', sheet: '28px', pill: '999px' },
  // Tutto sans serif: una famiglia per il testo, una (anche la stessa) per i titoli. I numeri usano le cifre tabellari.
  type: {
    display: { size: '40px', line: '44px', weight: 800, tracking: '-0.025em', family: 'display' },
    'title-page': { size: '28px', line: '32px', weight: 700, tracking: '-0.02em', family: 'display' },
    'title-section': { size: '20px', line: '26px', weight: 700, tracking: '-0.01em', family: 'display' },
    'card-title': { size: '16px', line: '22px', weight: 600, tracking: '-0.005em', family: 'sans' },
    body: { size: '15px', line: '22px', weight: 400, tracking: '0', family: 'sans' },
    'body-strong': { size: '15px', line: '22px', weight: 500, tracking: '0', family: 'sans' },
    meta: { size: '13px', line: '18px', weight: 500, tracking: '0', family: 'sans' },
    button: { size: '16px', line: '20px', weight: 600, tracking: '0.005em', family: 'sans' },
    nav: { size: '11px', line: '14px', weight: 600, tracking: '0.01em', family: 'sans' },
    'dense-body': { size: '14px', line: '20px', weight: 400, tracking: '0', family: 'sans' },
    'dense-table': { size: '13.5px', line: '18px', weight: 400, tracking: '0', family: 'sans' },
    label: { size: '11px', line: '14px', weight: 600, tracking: '0.12em', family: 'sans', upper: true },
    'num-hero': { size: '48px', line: '52px', weight: 700, tracking: '-0.035em', family: 'display', tabular: true },
    'num-total': { size: '32px', line: '36px', weight: 700, tracking: '-0.03em', family: 'display', tabular: true },
    'num-row': { size: '17px', line: '22px', weight: 600, tracking: '-0.01em', family: 'sans', tabular: true },
    code: { size: '13px', line: '18px', weight: 600, tracking: '0.08em', family: 'sans', tabular: true },
    lead: { size: '22px', line: '30px', weight: 400, tracking: '-0.01em', family: 'display' },
    'lead-sm': { size: '17px', line: '24px', weight: 400, tracking: '0', family: 'sans' },
  },
  motion: {
    'dur-clack': '80ms', 'dur-fast': '150ms', 'dur-base': '220ms', 'dur-slow': '300ms', 'dur-stagger': '30ms',
    'ease-out': 'cubic-bezier(0.22, 1, 0.36, 1)', 'ease-move': 'cubic-bezier(0.65, 0, 0.35, 1)', 'ease-in': 'cubic-bezier(0.4, 0, 1, 1)',
  },
  blur: { thin: '22px', thick: '36px', scrim: '3px' },
  z: { backdrop: 0, content: 1, sticky: 10, bottom: 20, overlay: 40, toast: 50, moment: 60 },
};

/* ------------------------------------------------------------------ */
/* 6. Uscite: variabili CSS                                           */
/* ------------------------------------------------------------------ */

function shadows(t, D) {
  const k = D ? 1 : 0.45; // nel chiaro le ombre pesano meno
  const sh = (a) => `oklch(0 0 0 / ${+(a * k).toFixed(3)})`;
  const c = (x, a) => css(withA(x, a));
  return {
    'shadow-glass': `inset 0 1px 0 var(--sheen), 0 12px 32px ${sh(0.35)}`,
    'shadow-float': `inset 0 1px 0 var(--sheen), 0 16px 40px ${sh(0.5)}`,
    'shadow-sheet': `inset 0 1px 0 var(--sheen), 0 -10px 40px ${sh(0.45)}`,
    'shadow-modal': `inset 0 1px 0 var(--sheen), 0 30px 80px ${sh(0.6)}`,
    'shadow-paper': `inset 0 1px 0 oklch(1 0 0 / 0.6), 0 14px 34px ${sh(0.45)}`,
    'shadow-object': `0 18px 40px ${sh(0.6)}, 0 0 40px ${c(t.primary, 0.35)}`,
    'glow-primary-btn': `inset 0 1px 0 ${c(color(t.primary.L + 0.33, t.primary.C * 0.35, t.primary.H), 0.5)}, inset 0 -2px 0 ${c(color(t.primary.L * 0.48, t.primary.C * 0.5, t.primary.H), 0.45)}, 0 0 0 1px ${c(color(t.primary.L * 0.66, t.primary.C * 0.68, t.primary.H), 0.7)}, 0 8px 22px ${c(t.primary, 0.42 * (D ? 1 : 0.7))}`,
    'glow-primary': `0 6px 16px ${c(t.primary, 0.35)}`,
    'glow-accent': `0 6px 16px ${c(t['accent-fill'], 0.3)}`,
    'glow-success': `0 0 0 1px ${c(t['success-fill'], 0.35)}, 0 0 28px ${c(t['success-fill'], 0.35)}`,
    'glow-warning': `0 0 0 1px ${c(t['warning-fill'], 0.35)}, 0 0 28px ${c(t['warning-fill'], 0.3)}`,
    'glow-danger': `0 0 0 1px ${c(t['danger-fill'], 0.25)}, 0 0 28px ${c(t.primary, 0.28)}`,
    'focus-ring': '0 0 0 2px var(--ground), 0 0 0 4px var(--focus)',
  };
}

/** Le dichiarazioni di colore e ombra di un tema, da mettere nel selettore che si vuole. */
function themeDecls(result, mode, indent = '  ') {
  const { tokens } = result.themes[mode];
  const L = [`${indent}color-scheme: ${mode};`];
  for (const [k, v] of Object.entries(tokens)) L.push(`${indent}--${k}: ${css(v)};`);
  for (const [k, v] of Object.entries(shadows(tokens, mode === 'dark'))) L.push(`${indent}--${k}: ${v};`);
  return L.join('\n');
}

function cssVars(result, { selectorFor } = {}) {
  const F = FOUNDATION;
  const cfg = result.config;
  const modes = Object.keys(result.themes);
  const sel = selectorFor || ((mode, i) => (i === 0 ? ':root' : `[data-theme="${mode}"]`));
  const out = [];
  out.push(`/* Lumen · tokens.css · generato da palette.js v${result.version} */`);
  out.push(`/* Primario: ${result.input.hex}${result.primary.adjusted ? ` → ${result.primary.hex} (luminosità spostata per il contrasto)` : ''} · testo sul primario ${result.primary.onPrimary === 'light' ? 'chiaro' : 'scuro'} · accento ${result.accent.rule} */`);
  out.push('');
  out.push(':root {');
  out.push(`  --font-sans: "${cfg.font.sans}", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;`);
  out.push(`  --font-display: "${cfg.font.display}", var(--font-sans);`);
  for (const [k, v] of Object.entries(F.space)) out.push(`  --space-${k}: ${v};`);
  for (const [k, v] of Object.entries(F.size)) out.push(`  --${k}: ${v};`);
  for (const [k, v] of Object.entries(F.breakpoint)) out.push(`  --bp-${k}: ${v};`);
  for (const [k, v] of Object.entries(F.radius)) out.push(`  --radius-${k}: ${v};`);
  for (const [k, v] of Object.entries(F.type)) {
    out.push(`  --text-${k}: ${v.weight} ${v.size}/${v.line} var(--font-${v.family});`);
    out.push(`  --text-${k}-tracking: ${v.tracking};`);
  }
  for (const [k, v] of Object.entries(F.motion)) out.push(`  --${k}: ${v};`);
  for (const [k, v] of Object.entries(F.blur)) out.push(`  --blur-${k}: ${v};`);
  for (const [k, v] of Object.entries(F.z)) out.push(`  --z-${k}: ${v};`);
  out.push('}');
  modes.forEach((mode, i) => {
    out.push('');
    out.push(`${sel(mode, i)} {`);
    out.push(themeDecls(result, mode));
    out.push('}');
  });
  return out.join('\n') + '\n';
}

/** Ponte verso Tailwind v4 (@theme) e shadcn/ui: le classi bg-primary, text-ink-muted, rounded-card… */
function tailwindTheme(result) {
  const names = Object.keys(Object.values(result.themes)[0].tokens);
  const F = FOUNDATION;
  const L = [];
  L.push('/* Lumen · tailwind.css · importare dopo tokens.css e "tailwindcss" */');
  L.push('@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));');
  L.push('');
  L.push('@theme inline {');
  L.push('  --color-*: initial;');
  for (const n of names) L.push(`  --color-${n}: var(--${n});`);
  const bridge = {
    background: 'ground', foreground: 'ink', card: 'glass-solid', 'card-foreground': 'ink', popover: 'glass-solid',
    'popover-foreground': 'ink', 'primary-foreground': 'on-primary', secondary: 'fill-raised',
    'secondary-foreground': 'ink', muted: 'layer-1', 'muted-foreground': 'ink-muted', 'accent-foreground': 'on-accent',
    destructive: 'primary-deep', 'destructive-foreground': 'on-primary', border: 'line-subtle', input: 'line-control', ring: 'focus',
  };
  for (const [k, v] of Object.entries(bridge)) L.push(`  --color-${k}: var(--${v});`);
  L.push('  --font-sans: var(--font-sans);');
  L.push('  --font-display: var(--font-display);');
  for (const [k, v] of Object.entries(F.radius)) L.push(`  --radius-${k}: ${v};`);
  for (const [k, v] of Object.entries(F.type)) {
    L.push(`  --text-${k}: ${v.size};`);
    L.push(`  --text-${k}--line-height: ${v.line};`);
    L.push(`  --text-${k}--font-weight: ${v.weight};`);
    L.push(`  --text-${k}--letter-spacing: ${v.tracking};`);
  }
  for (const [k, v] of Object.entries(F.breakpoint)) L.push(`  --breakpoint-${k}: ${v};`);
  for (const k of ['shadow-glass', 'shadow-float', 'shadow-sheet', 'shadow-modal', 'shadow-paper', 'shadow-object', 'glow-primary-btn', 'glow-primary', 'glow-accent', 'focus-ring'])
    L.push(`  --shadow-${k.replace(/^shadow-/, '')}: var(--${k});`);
  for (const [k, v] of Object.entries(F.motion)) if (k.startsWith('ease')) L.push(`  --${k}: ${v};`);
  L.push('  --container-col: var(--col-max);');
  L.push('  --container-flow: var(--flow-max);');
  L.push('  --container-side: var(--side-max);');
  L.push('}');
  L.push('');
  L.push('/* Nomi che shadcn/ui si aspetta come variabili */');
  L.push(':root {');
  L.push('  --background: var(--ground); --foreground: var(--ink); --card: var(--glass-solid); --card-foreground: var(--ink);');
  L.push('  --popover: var(--glass-solid); --popover-foreground: var(--ink); --primary-foreground: var(--on-primary);');
  L.push('  --secondary: var(--fill-raised); --secondary-foreground: var(--ink); --muted: var(--layer-1); --muted-foreground: var(--ink-muted);');
  L.push('  --accent-foreground: var(--on-accent); --destructive: var(--primary-deep); --border: var(--line-subtle);');
  L.push('  --input: var(--line-control); --ring: var(--focus); --radius: var(--radius-btn);');
  L.push('}');
  return L.join('\n') + '\n';
}

/** Token in formato JSON (stile Design Tokens W3C): colori per tema con OKLCH ed esadecimale. */
function tokensJson(result) {
  const color = {};
  for (const [mode, { tokens }] of Object.entries(result.themes)) {
    for (const [k, v] of Object.entries(tokens)) {
      color[k] = color[k] || { $type: 'color', $value: {} };
      color[k].$value[mode] = { oklch: css(v), hex: hex(v), alpha: v.a };
    }
  }
  return {
    $schema: 'lumen/tokens@2',
    generator: `palette.js v${result.version}`,
    input: result.config,
    primary: result.primary,
    accent: result.accent,
    statusHues: result.statusHues,
    color,
    foundation: FOUNDATION,
  };
}

function contrastReport(result) {
  const L = [`# Verifica dei contrasti`, '', `Primario in ingresso ${result.input.hex}; usato ${result.primary.hex}${result.primary.adjusted ? ' (spostato per reggere 4,5:1 col suo testo)' : ''}. Testo sul primario: ${result.primary.onPrimary === 'light' ? 'chiaro' : 'scuro'}. Accento: ${result.accent.rule} (tinta ${result.accent.hue}).`, ''];
  for (const [mode, { checks }] of Object.entries(result.themes)) {
    const fail = checks.filter((c) => !c.pass);
    L.push(`## Tema ${mode}: ${checks.length - fail.length}/${checks.length} coppie superate`, '');
    L.push('| Colore | Fondo | Rapporto | Minimo | Esito |', '|---|---|---|---|---|');
    for (const c of checks) L.push(`| ${c.fg} | ${c.bg} | ${c.ratio}:1 | ${c.kind === 'info' ? '—' : `${c.min}:1${c.kind === 'ui' ? ' (UI)' : ''}`} | ${c.kind === 'info' ? (c.note || 'info') : c.pass ? 'ok' : '**NO**'} |`);
    L.push('');
  }
  return L.join('\n');
}

window.__lumenPalette = { VERSION, generate, cssVars, themeDecls, contrastReport, tokensJson, tailwindTheme, FOUNDATION, DEFAULTS, color, rgb, hex, css, ratio, over, parseColor, maxChroma };
})();
/* Lumen · comportamenti senza dipendenze per le ricette CSS.
 * Lumen.boot(root)   mette le icone nella pagina e collega i campi (una volta sola, si può richiamare).
 * Lumen.format.*     le funzioni di formattazione, da usare anche lato server o in React.
 * Lumen.chart.*      grafici SVG che leggono i colori --chart-1…8 dal tema.
 * Lumen.palette      il generatore OKLCH (generate, cssVars, contrastReport…).
 */
(function (W) {
  'use strict';
  var D = W.document;
  var NS = 'http://www.w3.org/2000/svg';

  /* ---------------- Icone: tratto 1,75 su griglia 24, stile Lucide ---------------- */
  var P = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M10 17h4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    ticket: '<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z"/><path d="M14 7v10" stroke-dasharray="2 2"/>',
    back: '<path d="m15 18-6-6 6-6"/>', next: '<path d="m9 18 6-6-6-6"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>', 'chevron-up': '<path d="m18 15-6-6-6 6"/>',
    share: '<path d="M12 3v13M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>', check: '<path d="M20 6 9 17l-5-5"/>',
    alert: '<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
    grid: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v.01M17 21h4v-4M14 21v-.01"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3l-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/>',
    heart: '<path d="M12 20s-7.5-4.6-9.2-9.3A4.9 4.9 0 0 1 12 6.6a4.9 4.9 0 0 1 9.2 4.1C19.5 15.4 12 20 12 20z"/>',
    hourglass: '<path d="M6 3h12M6 21h12"/><path d="M7 3v2a5 5 0 0 0 10 0V3M7 21v-2a5 5 0 0 1 10 0v2"/>',
    megaphone: '<path d="M3 10v4h4l8 5V5l-8 5z"/><path d="M19 9a4 4 0 0 1 0 6"/>',
    logout: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
    spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
    inbox: '<path d="M3 13h5l1.5 3h5l1.5-3h5"/><path d="M5.5 5h13L21 13v6H3v-6z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    'eye-off': '<path d="M3 3l18 18M10.6 6a9.6 9.6 0 0 1 1.4-.1c6 0 9.5 6.1 9.5 6.1a17 17 0 0 1-2.6 3.4M6.4 6.9C3.9 8.5 2.5 12 2.5 12s3.5 6.5 9.5 6.5c1.6 0 3-.4 4.3-1.1M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    download: '<path d="M12 4v12M7 11l5 5 5-5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    more: '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
    'more-v': '<circle cx="12" cy="5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="19" r="1.2"/>',
    filter: '<path d="M3 5h18l-7 8.5V20l-4-2v-4.5z"/>',
    sort: '<path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/>',
    'arrow-up': '<path d="M12 19V5M5 12l7-7 7 7"/>', 'arrow-down': '<path d="M12 5v14M19 12l-7 7-7-7"/>',
    'arrow-right': '<path d="M5 12h14M12 5l7 7-7 7"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h3l2.4 11.5h11.4l2-8.5H6.4"/>',
    bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',
    package: '<path d="m12 3 8.5 4.5v9L12 21l-8.5-4.5v-9z"/><path d="m3.5 7.5 8.5 4.5 8.5-4.5M12 12v9"/>',
    truck: '<path d="M2.5 6h11v10h-11zM13.5 9h4l3 3.5V16h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    shield: '<path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6z"/><path d="m9 12 2 2 4-4"/>',
    zap: '<path d="M13 2.5 4.5 13.5H12l-1 8 8.5-11H12z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    'wifi-off': '<path d="M3 3l18 18M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5.2-2.7M19 13a10 10 0 0 0-2.1-1.6M2 9.5a15 15 0 0 1 4.6-2.8M22 9.5A15 15 0 0 0 11 5.6M12 20h.01"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.5-4.5L3 9M4 13a8 8 0 0 0 14.5 4.5L21 15"/><path d="M3 4v5h5M21 20v-5h-5"/>',
    message: '<path d="M4 5h16v11H9l-5 4z"/>',
    send: '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>',
    map: '<path d="m9 4-6 2.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
    gift: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8S10.5 3 7.5 4.5 9 8 12 8zM12 8s1.5-5 4.5-3.5S15 8 12 8z"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
    percent: '<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
    euro: '<path d="M18 6.5A7 7 0 1 0 18 17.5M4 10h10M4 14h10"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    play: '<path d="M7 4v16l13-8z"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>',
    dumbbell: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
    leaf: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19 13 11"/>',
    building: '<path d="M4 21V4h11v17M15 9h5v12M8 8h3M8 12h3M8 16h3M3 21h18"/>',
    wallet: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H18v4"/><path d="M4 6.5V18a2 2 0 0 0 2 2h14V8H6.5A2.5 2.5 0 0 1 4 6.5z"/><circle cx="16" cy="14" r="1.3"/>',
    bank: '<path d="M3 9 12 4l9 5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
    apple: '<path d="M16 3c.3 1.6-.9 3.4-2.6 3.5C13.1 5 14.4 3.3 16 3zM12.5 7.5c1.2 0 2-.8 3.5-.8 1.2 0 2.6.7 3.4 2-3 1.7-2.5 6 .6 7.2-.6 1.6-1.9 4.1-3.6 4.1-1.4 0-1.8-.8-3.4-.8s-2.1.8-3.4.8c-2 0-4.6-4.3-4.6-8.3 0-3 2-4.9 3.9-4.9 1.4 0 2.4.7 3.6.7z"/>',
    command: '<path d="M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3z"/>',
    enter: '<path d="M20 5v7a3 3 0 0 1-3 3H5M9 11l-4 4 4 4"/>'
  };
  var ICONS = Object.keys(P);

  function sprite() {
    if (!D || D.getElementById('lumen-icons')) return;
    var s = '<svg xmlns="' + NS + '" id="lumen-icons" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>';
    ICONS.forEach(function (k) { s += '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + P[k] + '</symbol>'; });
    s += '</defs></svg>';
    var host = D.body || D.documentElement;
    host.insertAdjacentHTML('afterbegin', s);
  }
  function icon(name, cls) { return '<svg class="i' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }

  /* ---------------- Formattazione ---------------- */
  var digits = function (v) { return String(v || '').replace(/\D+/g, ''); };
  function cardBrand(num) {
    var n = digits(num);
    if (/^4/.test(n)) return 'visa';
    if (/^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/.test(n)) return 'mastercard';
    if (/^3[47]/.test(n)) return 'amex';
    if (/^(5018|5020|5038|6304|6759|676[1-3])/.test(n)) return 'maestro';
    return '';
  }
  function luhn(num) {
    var n = digits(num), sum = 0, alt = false;
    if (n.length < 12) return false;
    for (var i = n.length - 1; i >= 0; i--) { var d = +n[i]; if (alt) { d *= 2; if (d > 9) d -= 9; } sum += d; alt = !alt; }
    return sum % 10 === 0;
  }
  var format = {
    card: function (v) {
      var n = digits(v), b = cardBrand(n);
      if (b === 'amex') { n = n.slice(0, 15); return [n.slice(0, 4), n.slice(4, 10), n.slice(10)].filter(Boolean).join(' '); }
      n = n.slice(0, 19); return n.replace(/(\d{4})(?=\d)/g, '$1 ');
    },
    expiry: function (v) { var n = digits(v).slice(0, 4); if (n.length === 1 && +n > 1) n = '0' + n; return n.length > 2 ? n.slice(0, 2) + '/' + n.slice(2) : n; },
    cvc: function (v) { return digits(v).slice(0, 4); },
    /* Importo all'italiana: punto per le migliaia, virgola per i decimali (al massimo 2). */
    amount: function (v, dec) {
      dec = dec == null ? 2 : dec;
      var s = String(v || '').replace(/[^\d,]/g, ''), i = s.indexOf(',');
      var int = (i < 0 ? s : s.slice(0, i)).replace(/^0+(?=\d)/, ''), frac = i < 0 ? null : s.slice(i + 1).replace(/,/g, '').slice(0, dec);
      int = int.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
      return frac === null ? int : (int || '0') + ',' + frac;
    },
    percent: function (v) { var a = format.amount(v, 1); var n = parseFloat(a.replace(/\./g, '').replace(',', '.')); return n > 100 ? '100' : a; },
    phone: function (v) { var n = digits(v).slice(0, 11); return [n.slice(0, 3), n.slice(3, 6), n.slice(6)].filter(Boolean).join(' '); },
    iban: function (v) { return String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 34).replace(/(.{4})(?=.)/g, '$1 '); },
    cf: function (v) { return String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16); },
    vat: function (v) { return digits(v).slice(0, 11); },
    cap: function (v) { return digits(v).slice(0, 5); },
    date: function (v) { var n = digits(v).slice(0, 8); return n.replace(/^(\d{2})(\d)/, '$1/$2').replace(/^(\d{2}\/\d{2})(\d)/, '$1/$2'); },
    time: function (v) { var n = digits(v).slice(0, 4); return n.length > 2 ? n.slice(0, 2) + ':' + n.slice(2) : n; },
    euro: function (n) { return '€ ' + Number(n).toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); },
    number: function (n, d) { return Number(n).toLocaleString('it-IT', { maximumFractionDigits: d == null ? 0 : d }); },
    compact: function (n) { return n >= 1e6 ? format.number(n / 1e6, 1) + ' Mln' : n >= 1e4 ? format.number(n / 1e3, 1) + 'k' : format.number(n); }
  };
  var check = {
    card: function (v) { return luhn(v); },
    expiry: function (v) { var m = /^(\d{2})\/(\d{2})$/.exec(v || ''); if (!m || +m[1] < 1 || +m[1] > 12) return false; var now = new Date(), y = 2000 + +m[2]; return y > now.getFullYear() || (y === now.getFullYear() && +m[1] >= now.getMonth() + 1); },
    iban: function (v) {
      var s = String(v || '').replace(/\s+/g, '').toUpperCase(); if (s.length < 15) return false;
      s = s.slice(4) + s.slice(0, 4); var r = 0;
      for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i), x = c >= 65 ? String(c - 55) : s[i]; for (var j = 0; j < x.length; j++) r = (r * 10 + +x[j]) % 97; }
      return r === 1;
    },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v || ''); },
    password: function (v) { v = v || ''; var s = 0; if (v.length >= 8) s++; if (/[A-Z]/.test(v) && /[a-z]/.test(v)) s++; if (/\d/.test(v)) s++; if (/[^A-Za-z0-9]/.test(v) || v.length >= 14) s++; return v ? Math.max(1, s) : 0; }
  };

  /* Riposiziona il cursore dopo la formattazione contando le cifre/lettere prima di lui. */
  function applyFormat(el, fn) {
    var pos = el.selectionStart == null ? el.value.length : el.selectionStart;
    var sig = el.value.slice(0, pos).replace(/[^0-9A-Za-z,]/g, '').length;
    var out = fn(el.value);
    if (out === el.value) return;
    el.value = out;
    var i = 0, seen = 0;
    while (i < out.length && seen < sig) { if (/[0-9A-Za-z,]/.test(out[i])) seen++; i++; }
    try { el.setSelectionRange(i, i); } catch (e) { /* input non testuale */ }
  }

  function on(el, ev, fn) { el.addEventListener(ev, fn); }
  function once(el, key) { if (el['__l' + key]) return false; el['__l' + key] = 1; return true; }
  var $$ = function (sel, r) { return Array.prototype.slice.call((r || D).querySelectorAll(sel)); };

  function enhance(root) {
    root = root || D;
    $$('input[data-format]', root).forEach(function (el) {
      if (!once(el, 'f')) return;
      var kind = el.getAttribute('data-format'), fn = format[kind]; if (!fn) return;
      var ctrl = el.closest('.ds-control');
      var upd = function () {
        applyFormat(el, fn);
        if (kind === 'card' && ctrl) {
          var b = ctrl.querySelector('.ds-cardbrand'), br = cardBrand(el.value);
          if (b) { b.textContent = br ? ({ visa: 'Visa', mastercard: 'MC', amex: 'Amex', maestro: 'Maestro' })[br] : '····'; b.classList.toggle('is-known', !!br); }
          var full = digits(el.value).length >= (br === 'amex' ? 15 : 16);
          ctrl.classList.toggle('is-valid', full && luhn(el.value)); ctrl.classList.toggle('is-error', full && !luhn(el.value));
          var pv = D.querySelector('[data-card-preview="num"]'); if (pv) pv.textContent = (format.card(el.value) || '').padEnd(19, '•').replace(/(.{4}) ?/g, '$1 ').trim().slice(0, 19).replace(/[^\d ]/g, '•');
        }
        if (kind === 'expiry' && ctrl) { var ok = el.value.length === 5 && check.expiry(el.value); ctrl.classList.toggle('is-valid', ok); ctrl.classList.toggle('is-error', el.value.length === 5 && !ok); var pe = D.querySelector('[data-card-preview="exp"]'); if (pe) pe.textContent = el.value || 'MM/AA'; }
        if (kind === 'iban' && ctrl) { var full2 = el.value.replace(/\s/g, '').length >= 27; ctrl.classList.toggle('is-valid', full2 && check.iban(el.value)); ctrl.classList.toggle('is-error', full2 && !check.iban(el.value)); }
      };
      on(el, 'input', upd); upd();
    });
    $$('[data-card-preview-name]', root).forEach(function (el) { if (!once(el, 'n')) return; on(el, 'input', function () { var t = D.querySelector('[data-card-preview="name"]'); if (t) t.textContent = el.value || 'Nome sulla carta'; }); });
    // Mostra/nascondi password
    $$('[data-reveal]', root).forEach(function (b) {
      if (!once(b, 'r')) return;
      on(b, 'click', function () {
        var inp = b.closest('.ds-control').querySelector('input'); var show = inp.type === 'password';
        inp.type = show ? 'text' : 'password'; b.setAttribute('aria-pressed', String(show)); b.setAttribute('aria-label', show ? 'Nascondi password' : 'Mostra password');
        b.innerHTML = icon(show ? 'eye-off' : 'eye');
      });
    });
    // Forza della password
    $$('input[data-strength]', root).forEach(function (el) {
      if (!once(el, 's')) return;
      var meter = D.getElementById(el.getAttribute('data-strength')); if (!meter) return;
      var words = ['', 'Debole', 'Discreta', 'Buona', 'Forte'];
      var upd = function () {
        var lv = check.password(el.value); meter.setAttribute('data-level', lv);
        var w = meter.querySelector('.ds-strength__word'); if (w) w.textContent = words[lv] || '';
        $$('[data-rule]', meter.parentNode).forEach(function (li) {
          var r = li.getAttribute('data-rule'), v = el.value;
          var ok = r === 'len' ? v.length >= 8 : r === 'case' ? /[A-Z]/.test(v) && /[a-z]/.test(v) : r === 'num' ? /\d/.test(v) : /[^A-Za-z0-9]/.test(v);
          li.classList.toggle('is-ok', ok); li.querySelector('use').setAttribute('href', ok ? '#i-check' : '#i-minus');
        });
      };
      on(el, 'input', upd); upd();
    });
    // Contatore di caratteri
    $$('[data-count]', root).forEach(function (el) {
      if (!once(el, 'c')) return;
      var out = D.getElementById(el.getAttribute('data-count')), max = +el.getAttribute('maxlength') || +el.getAttribute('data-max') || 0;
      var upd = function () { if (out) { out.textContent = el.value.length + (max ? ' / ' + max : ''); out.classList.toggle('is-over', max && el.value.length > max); } };
      on(el, 'input', upd); upd();
    });
    // Codice a celle: avanza, torna indietro, incolla tutto
    $$('.ds-otp', root).forEach(function (box) {
      if (!once(box, 'o')) return;
      var cells = $$('input', box);
      cells.forEach(function (c, i) {
        on(c, 'input', function () {
          c.value = digits(c.value).slice(-1); c.classList.toggle('is-filled', !!c.value);
          if (c.value && cells[i + 1]) cells[i + 1].focus();
          box.classList.remove('is-error', 'is-ok');
          if (cells.every(function (x) { return x.value; })) box.dispatchEvent(new CustomEvent('complete', { detail: cells.map(function (x) { return x.value; }).join('') }));
        });
        on(c, 'keydown', function (e) { if (e.key === 'Backspace' && !c.value && cells[i - 1]) { cells[i - 1].focus(); cells[i - 1].value = ''; cells[i - 1].classList.remove('is-filled'); } });
        on(c, 'paste', function (e) {
          var t = digits((e.clipboardData || W.clipboardData).getData('text')); if (!t) return; e.preventDefault();
          cells.forEach(function (x, j) { x.value = t[j] || ''; x.classList.toggle('is-filled', !!x.value); });
          (cells[Math.min(t.length, cells.length) - 1] || c).focus();
        });
      });
    });
    // Cursori
    $$('.ds-slider', root).forEach(function (s) {
      if (!once(s, 'sl')) return;
      var ins = $$('input[type=range]', s), bub = $$('.ds-slider__bubble', s), unit = s.getAttribute('data-unit') || '', pre = s.getAttribute('data-prefix') || '';
      var pct = function (el) { var mn = +el.min || 0, mx = +el.max || 100; return (el.value - mn) / (mx - mn) * 100; };
      var upd = function () {
        if (ins.length === 2 && +ins[0].value > +ins[1].value) { var t = ins[0].value; ins[0].value = ins[1].value; ins[1].value = t; }
        var a = ins.length === 2 ? pct(ins[0]) : 0, b = pct(ins[ins.length - 1]);
        s.style.setProperty('--a', a + '%'); s.style.setProperty('--b', b + '%');
        ins.forEach(function (el, i) { if (bub[i]) { var p = pct(el); bub[i].style.left = 'calc(' + p + '% + ' + (11 - p * 0.22) + 'px)'; bub[i].textContent = pre + format.number(el.value) + unit; } });
      };
      ins.forEach(function (el) { on(el, 'input', upd); }); upd();
    });
    // Quantità
    $$('.ds-stepper', root).forEach(function (s) {
      if (!once(s, 'st')) return;
      var out = s.querySelector('output,input'), btn = $$('button', s), mn = +(s.getAttribute('data-min') || 0), mx = +(s.getAttribute('data-max') || 99);
      var set = function (v) { v = Math.max(mn, Math.min(mx, v)); if (out.tagName === 'INPUT') out.value = v; else out.textContent = v; btn[0].disabled = v <= mn; btn[1].disabled = v >= mx; };
      var get = function () { return +(out.value || out.textContent) || 0; };
      on(btn[0], 'click', function () { set(get() - 1); }); on(btn[1], 'click', function () { set(get() + 1); }); set(get());
    });
    // Etichette nel campo
    $$('.ds-tags', root).forEach(function (box) {
      if (!once(box, 'tg')) return;
      var inp = box.querySelector('input');
      var add = function (t) { t = t.trim(); if (!t) return; var s = D.createElement('span'); s.className = 'ds-tag'; s.innerHTML = '<span></span><button type="button" aria-label="Togli">' + icon('x') + '</button>'; s.firstChild.textContent = t; box.insertBefore(s, inp); };
      on(box, 'click', function (e) { var b = e.target.closest('.ds-tag button'); if (b) b.parentNode.remove(); else inp.focus(); });
      on(inp, 'keydown', function (e) {
        if ((e.key === 'Enter' || e.key === ',') && inp.value.trim()) { e.preventDefault(); add(inp.value); inp.value = ''; }
        if (e.key === 'Backspace' && !inp.value) { var last = inp.previousElementSibling; if (last && last.classList.contains('ds-tag')) last.remove(); }
      });
    });
    // Scelte a pressione: chip, gruppi di bottoni, giorni, voti
    $$('[data-toggle-group]', root).forEach(function (g) {
      if (!once(g, 'tgl')) return;
      var multi = g.getAttribute('data-toggle-group') === 'multi';
      on(g, 'click', function (e) {
        var b = e.target.closest('[aria-pressed]'); if (!b || !g.contains(b)) return;
        if (multi) { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); return; }
        $$('[aria-pressed]', g).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      });
    });
    $$('[role=tablist]', root).forEach(function (g) {
      if (!once(g, 'tab')) return;
      on(g, 'click', function (e) { var b = e.target.closest('[role=tab]'); if (!b) return; $$('[role=tab]', g).forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); }); });
    });
    $$('.ds-rating[data-rate]', root).forEach(function (r) {
      if (!once(r, 'rt')) return;
      var bs = $$('button', r), out = r.parentNode.querySelector('.ds-rating__value');
      bs.forEach(function (b, i) {
        on(b, 'click', function () { bs.forEach(function (x, j) { x.classList.toggle('is-on', j <= i); x.setAttribute('aria-checked', String(j === i)); }); if (out) out.textContent = (i + 1) + ',0'; });
      });
    });
    $$('.ds-drop', root).forEach(function (d) {
      if (!once(d, 'dr')) return;
      ['dragenter', 'dragover'].forEach(function (ev) { on(d, ev, function (e) { e.preventDefault(); d.classList.add('is-over'); }); });
      ['dragleave', 'drop'].forEach(function (ev) { on(d, ev, function (e) { e.preventDefault(); d.classList.remove('is-over'); }); });
    });
  }

  /* ---------------- Grafici (SVG, colori dal tema) ---------------- */
  function el(tag, attrs, parent) {
    var n = D.createElementNS(NS, tag);
    for (var k in attrs) if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n); return n;
  }
  function svg(host, w, h) { host.innerHTML = ''; return el('svg', { viewBox: '0 0 ' + w + ' ' + h, role: 'img' }, host); }
  var col = function (c) { return typeof c === 'number' ? 'var(--chart-' + c + ')' : (c || 'var(--chart-1)'); };
  function niceMax(v) { var p = Math.pow(10, Math.floor(Math.log10(v || 1))), m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }
  function smooth(pts) {
    if (pts.length < 3) return 'M' + pts.map(function (p) { return p.join(','); }).join('L');
    var d = 'M' + pts[0][0] + ',' + pts[0][1];
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2, t = 0.18;
      d += 'C' + (p1[0] + (p2[0] - p0[0]) * t) + ',' + (p1[1] + (p2[1] - p0[1]) * t) + ' ' + (p2[0] - (p3[0] - p1[0]) * t) + ',' + (p2[1] - (p3[1] - p1[1]) * t) + ' ' + p2[0] + ',' + p2[1];
    }
    return d;
  }
  function axisY(s, o, max, ticks, fmt) {
    for (var i = 0; i <= ticks; i++) {
      var v = max / ticks * i, y = o.t + o.h - o.h * (v / max);
      el('line', { x1: o.l, x2: o.l + o.w, y1: y, y2: y, class: 'c-grid' }, s);
      el('text', { x: o.l - 8, y: y + 4, 'text-anchor': 'end', class: 'c-axis' }, s).textContent = (fmt || format.compact)(v);
    }
  }
  var chart = {
    /* Linee e aree. opt: {labels, series:[{data, color, area, dash, name}], height, max, ticks, format, marker:true|index} */
    line: function (host, o) {
      var W0 = o.width || (host.clientWidth > 200 ? Math.round(host.clientWidth) : 600), H0 = o.height || 240, m = { l: 44, r: 12, t: 12, b: 28 }, s = svg(host, W0, H0);
      var g = { l: m.l, t: m.t, w: W0 - m.l - m.r, h: H0 - m.t - m.b };
      var all = []; o.series.forEach(function (se) { all = all.concat(se.data); });
      var max = o.max || niceMax(Math.max.apply(null, all)), n = o.labels.length, ticks = o.ticks || 4;
      axisY(s, g, max, ticks, o.format);
      var step = Math.max(1, Math.ceil(n / (o.xTicks || 7)));
      o.labels.forEach(function (lb, i) { if (i % step === 0 || i === n - 1) el('text', { x: g.l + g.w * i / (n - 1), y: H0 - 8, 'text-anchor': i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle', class: 'c-axis' }, s).textContent = lb; });
      o.series.forEach(function (se) {
        var pts = se.data.map(function (v, i) { return [+(g.l + g.w * i / (n - 1)).toFixed(1), +(g.t + g.h - g.h * v / max).toFixed(1)]; });
        var d = o.curve === false ? 'M' + pts.map(function (p) { return p.join(','); }).join('L') : smooth(pts);
        var st = '--c:' + col(se.color);
        if (se.area) el('path', { d: d + 'L' + pts[pts.length - 1][0] + ',' + (g.t + g.h) + 'L' + pts[0][0] + ',' + (g.t + g.h) + 'Z', class: 'c-area', style: st }, s);
        el('path', { d: d, class: 'c-line' + (se.dash ? ' c-line--dash' : ''), style: st }, s);
        var mk = o.marker === true ? pts.length - 1 : o.marker;
        if (mk != null && !se.dash) { var p = pts[mk]; if (o.cursor) el('line', { x1: p[0], x2: p[0], y1: g.t, y2: g.t + g.h, class: 'c-cursor' }, s); el('circle', { cx: p[0], cy: p[1], r: 5, class: 'c-dot', style: st }, s); }
      });
      return s;
    },
    /* Barre verticali: semplici, raggruppate o impilate. opt: {labels, series:[{data,color}], stacked, highlight} */
    bar: function (host, o) {
      var W0 = o.width || (host.clientWidth > 200 ? Math.round(host.clientWidth) : 600), H0 = o.height || 240, m = { l: 44, r: 8, t: 12, b: 28 }, s = svg(host, W0, H0);
      var g = { l: m.l, t: m.t, w: W0 - m.l - m.r, h: H0 - m.t - m.b }, n = o.labels.length, k = o.series.length;
      var tot = o.labels.map(function (_, i) { return o.series.reduce(function (a, se) { return a + se.data[i]; }, 0); });
      var max = o.max || niceMax(o.stacked ? Math.max.apply(null, tot) : Math.max.apply(null, o.series.map(function (se) { return Math.max.apply(null, se.data); })));
      axisY(s, g, max, o.ticks || 4, o.format);
      var slot = g.w / n, bw = o.stacked || k === 1 ? Math.min(36, slot * 0.56) : Math.min(18, slot * 0.7 / k), r = Math.min(6, bw / 2.5);
      o.labels.forEach(function (lb, i) {
        var x0 = g.l + slot * i + slot / 2, acc = 0;
        el('text', { x: x0, y: H0 - 8, 'text-anchor': 'middle', class: 'c-axis' }, s).textContent = lb;
        o.series.forEach(function (se, j) {
          var v = se.data[i], h = g.h * v / max, x, y;
          if (o.stacked) { x = x0 - bw / 2; y = g.t + g.h - h - g.h * acc / max; acc += v; }
          else { x = x0 - (bw * k + 3 * (k - 1)) / 2 + j * (bw + 3); y = g.t + g.h - h; }
          var top = o.stacked ? j === k - 1 : true, soft = o.highlight != null && o.highlight !== i;
          el('path', { d: barPath(x, y, bw, h, top ? r : 0), class: soft ? 'c-bar c-bar--soft' : 'c-bar', style: '--c:' + col(se.color) }, s);
        });
      });
      return s;
    },
    /* Ciambella. opt: {data:[{name,value,color}], value, label, thickness} */
    donut: function (host, o) {
      var S = 220, R = 96, th = o.thickness || 26, s = svg(host, S, S), c = S / 2, tot = o.data.reduce(function (a, d) { return a + d.value; }, 0), a0 = -Math.PI / 2, gap = 0.025;
      o.data.forEach(function (d) {
        var a1 = a0 + Math.PI * 2 * d.value / tot;
        el('path', { d: arcPath(c, c, R - th / 2, a0 + gap / 2, a1 - gap / 2), class: 'c-arc', 'stroke-width': th, 'stroke-linecap': 'butt', style: '--c:' + col(d.color) }, s);
        a0 = a1;
      });
      if (o.value != null) { el('text', { x: c, y: c + 4, 'text-anchor': 'middle', class: 'c-label', style: 'font-size:30px;font-weight:800' }, s).textContent = o.value; }
      if (o.label) el('text', { x: c, y: c + 26, 'text-anchor': 'middle', class: 'c-label c-label--muted', style: 'font-size:12px' }, s).textContent = o.label;
      return s;
    },
    /* Lancetta a semicerchio. opt: {value, max, label, color, zones:true} */
    gauge: function (host, o) {
      var Wd = 240, Ht = 140, s = svg(host, Wd, Ht), cx = Wd / 2, cy = 120, R = 96, th = 18, p = Math.max(0, Math.min(1, o.value / (o.max || 100)));
      el('path', { d: arcPath(cx, cy, R, Math.PI, Math.PI * 2), class: 'c-track', 'stroke-width': th, 'stroke-linecap': 'round' }, s);
      el('path', { d: arcPath(cx, cy, R, Math.PI, Math.PI * (1 + p)), class: 'c-arc', 'stroke-width': th, style: '--c:' + col(o.color || 'var(--primary-text)') }, s);
      el('text', { x: cx, y: cy - 14, 'text-anchor': 'middle', class: 'c-label', style: 'font-size:34px;font-weight:800' }, s).textContent = o.text || o.value;
      if (o.label) el('text', { x: cx, y: cy + 10, 'text-anchor': 'middle', class: 'c-label c-label--muted' }, s).textContent = o.label;
      return s;
    },
    /* Linea minima per i numeri. */
    spark: function (host, data, color, area) {
      var Wd = 96, Ht = 36, s = svg(host, Wd, Ht), mx = Math.max.apply(null, data), mn = Math.min.apply(null, data), n = data.length;
      var pts = data.map(function (v, i) { return [+(2 + (Wd - 4) * i / (n - 1)).toFixed(1), +(4 + (Ht - 8) * (1 - (v - mn) / ((mx - mn) || 1))).toFixed(1)]; });
      var d = smooth(pts), st = '--c:' + col(color || 1);
      if (area !== false) el('path', { d: d + 'L' + (Wd - 2) + ',' + Ht + 'L2,' + Ht + 'Z', class: 'c-area', style: st }, s);
      el('path', { d: d, class: 'c-line', style: st, 'stroke-width': 2 }, s);
      var p = pts[n - 1]; el('circle', { cx: p[0], cy: p[1], r: 3, class: 'c-dot', style: st, 'stroke-width': 1.5 }, s);
      host.parentNode && host.parentNode.closest && host.closest('.ds-chart--brand');
      return s;
    },
    /* Ragnatela. opt: {axes:[...], series:[{data(0..1), color}]} */
    radar: function (host, o) {
      var S = 280, s = svg(host, S, S), c = S / 2, R = 96, n = o.axes.length;
      var pt = function (i, r) { var a = -Math.PI / 2 + Math.PI * 2 * i / n; return [c + Math.cos(a) * R * r, c + Math.sin(a) * R * r]; };
      [0.25, 0.5, 0.75, 1].forEach(function (r) { el('polygon', { points: o.axes.map(function (_, i) { return pt(i, r).join(','); }).join(' '), class: 'c-web' }, s); });
      o.axes.forEach(function (lb, i) { var p = pt(i, 1), q = pt(i, 1.22); el('line', { x1: c, y1: c, x2: p[0], y2: p[1], class: 'c-web' }, s); el('text', { x: q[0], y: q[1] + 4, 'text-anchor': Math.abs(q[0] - c) < 4 ? 'middle' : q[0] < c ? 'end' : 'start', class: 'c-axis' }, s).textContent = lb; });
      o.series.forEach(function (se) { el('polygon', { points: se.data.map(function (v, i) { return pt(i, v).join(','); }).join(' '), class: 'c-shape', style: '--c:' + col(se.color) }, s); });
      return s;
    },
    /* Dispersione e bolle. opt: {series:[{points:[[x,y,r?]], color}], xMax, yMax, xLabel, yLabel} */
    scatter: function (host, o) {
      var W0 = o.width || (host.clientWidth > 200 ? Math.round(host.clientWidth) : 600), H0 = o.height || 260, m = { l: 44, r: 16, t: 12, b: 32 }, s = svg(host, W0, H0), g = { l: m.l, t: m.t, w: W0 - m.l - m.r, h: H0 - m.t - m.b };
      axisY(s, g, o.yMax, 4, o.format);
      for (var i = 0; i <= 5; i++) el('text', { x: g.l + g.w * i / 5, y: H0 - 12, 'text-anchor': i === 0 ? 'start' : i === 5 ? 'end' : 'middle', class: 'c-axis' }, s).textContent = format.compact(o.xMax * i / 5);
      if (o.xLabel) el('text', { x: g.l + g.w, y: H0, 'text-anchor': 'end', class: 'c-axis' }, s).textContent = o.xLabel;
      o.series.forEach(function (se) { se.points.forEach(function (p) { el('circle', { cx: g.l + g.w * p[0] / o.xMax, cy: g.t + g.h - g.h * p[1] / o.yMax, r: p[2] || 5, class: 'c-bubble', style: '--c:' + col(se.color) }, s); }); });
      return s;
    },
    /* Imbuto: passi di un percorso con il tasso di passaggio. opt: {steps:[{name,value}]} */
    funnel: function (host, o) {
      var W0 = host.clientWidth > 200 ? Math.round(host.clientWidth) : 600, rowH = 46, gap = 8, n = o.steps.length, H0 = n * (rowH + gap), s = svg(host, W0, H0), max = o.steps[0].value, lw = 200;
      o.steps.forEach(function (st, i) {
        var w = (W0 - lw - 70) * st.value / max, x = lw + ((W0 - lw - 70) - w) / 2, y = i * (rowH + gap);
        el('text', { x: 0, y: y + rowH / 2 + 4, class: 'c-label c-label--muted' }, s).textContent = st.name;
        el('rect', { x: x, y: y, width: Math.max(w, 4), height: rowH, rx: 10, class: 'c-bar', style: '--c:' + col(i === n - 1 ? 1 : 'var(--chart-seq-' + Math.max(2, 5 - i) + ')') }, s);
        el('text', { x: lw - 16, y: y + rowH / 2 + 4, 'text-anchor': 'end', class: 'c-label' }, s).textContent = format.number(st.value);
        el('text', { x: W0, y: y + rowH / 2 + 4, 'text-anchor': 'end', class: 'c-label c-label--muted' }, s).textContent = i ? format.number(st.value / o.steps[i - 1].value * 100, 0) + '%' : '100%';
      });
      return s;
    },
    /* Mappa di calore a celle (HTML): values 0..5. */
    heat: function (host, values) { host.innerHTML = values.map(function (v) { return '<i data-v="' + v + '"></i>'; }).join(''); }
  };
  function barPath(x, y, w, h, r) { if (h <= 0) return ''; r = Math.min(r, h); return 'M' + x + ',' + (y + h) + 'V' + (y + r) + 'Q' + x + ',' + y + ' ' + (x + r) + ',' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) + 'V' + (y + h) + 'Z'; }
  function arcPath(cx, cy, r, a0, a1) {
    var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    return 'M' + x0.toFixed(2) + ',' + y0.toFixed(2) + 'A' + r + ',' + r + ' 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + x1.toFixed(2) + ',' + y1.toFixed(2);
  }

  /* Ricolora un contenitore (o la pagina) partendo da un primario: usa il generatore. */
  function recolor(primary, opts) {
    opts = opts || {};
    if (!W.__lumenPalette) return null;
    var pal = W.__lumenPalette, r = pal.generate({ primary: primary }), target = opts.target || D.documentElement;
    var mode = opts.mode || (target.closest && target.closest('[data-theme]') ? target.closest('[data-theme]').getAttribute('data-theme') : 'dark');
    var decls = pal.themeDecls(r, mode === 'light' ? 'light' : 'dark', '');
    decls.split('\n').forEach(function (line) { var m = /^\s*(--[\w-]+):\s*(.+);\s*$/.exec(line); if (m) target.style.setProperty(m[1], m[2]); });
    return r;
  }

  var booted = false;
  function boot(root) { sprite(); enhance(root || D); booted = true; }
  if (D) { if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { boot(); }); else boot(); }

  W.Lumen = { version: '2.0.0', boot: boot, enhance: enhance, icon: icon, icons: ICONS, format: format, check: check, cardBrand: cardBrand, chart: chart, recolor: recolor, get palette() { return W.__lumenPalette; } };
})(window);

/* Lumen · comportamenti dei componenti presi da STC (combobox, copia, modifica sul posto, PIN, conferma scritta, albero, campioni) + grafico misto. */
(function (W) {
  'use strict';
  var D = W.document;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); };
  var once = function (el, k) { var a = 'data-lm-' + k; if (el.hasAttribute(a)) return false; el.setAttribute(a, ''); return true; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  function more(root) {
    root = root || D;
    /* Combobox: filtra le opzioni mentre scrivi, evidenzia la parte trovata; con data-multi aggiunge pillole */
    $$('.ds-combo[data-combo]', root).forEach(function (c) {
      if (!once(c, 'cb')) return;
      var inp = c.querySelector('input'), list = c.querySelector('.ds-combo__list'), box = c.querySelector('.ds-combo__box'), multi = c.hasAttribute('data-multi');
      var opts = $$('.ds-combo__opt', list).map(function (o) { return { el: o, label: o.getAttribute('data-label') || o.textContent.trim() }; });
      var empty = list.querySelector('.ds-combo__empty');
      function filter() {
        var q = inp.value.trim().toLowerCase(), n = 0;
        opts.forEach(function (o) {
          var i = o.label.toLowerCase().indexOf(q), show = !q || i >= 0;
          o.el.hidden = !show; if (show) n++;
          var lab = o.el.querySelector('.ds-combo__lab') || o.el;
          if (lab === o.el) return;
          lab.innerHTML = q && i >= 0 ? esc(o.label.slice(0, i)) + '<mark>' + esc(o.label.slice(i, i + q.length)) + '</mark>' + esc(o.label.slice(i + q.length)) : esc(o.label);
        });
        if (empty) empty.hidden = n > 0;
      }
      inp.addEventListener('input', filter);
      list.addEventListener('click', function (e) {
        var o = e.target.closest('.ds-combo__opt'); if (!o) return;
        if (multi) {
          var on = o.getAttribute('aria-selected') !== 'true'; o.setAttribute('aria-selected', String(on));
          var lab = o.getAttribute('data-label') || o.textContent.trim(), ex = box.querySelector('.ds-tag[data-v="' + lab + '"]');
          if (on && !ex) { var t = D.createElement('span'); t.className = 'ds-tag'; t.setAttribute('data-v', lab); t.innerHTML = esc(lab) + '<button class="ds-tag__x" type="button" aria-label="Togli ' + esc(lab) + '">' + (W.Lumen && W.Lumen.icon ? W.Lumen.icon('x') : '×') + '</button>'; box.insertBefore(t, inp); }
          if (!on && ex) ex.remove();
          inp.value = ''; filter(); inp.focus();
        } else {
          $$('.ds-combo__opt', list).forEach(function (x) { x.setAttribute('aria-selected', String(x === o)); });
          inp.value = o.getAttribute('data-label') || o.textContent.trim(); filter();
        }
      });
      box.addEventListener('click', function (e) {
        var x = e.target.closest('.ds-tag__x'); if (!x) return;
        var t = x.closest('.ds-tag'), v = t.getAttribute('data-v'); t.remove();
        opts.forEach(function (o) { if (o.label === v) o.el.setAttribute('aria-selected', 'false'); });
      });
    });
    /* Copia */
    $$('.ds-copy', root).forEach(function (c) {
      if (!once(c, 'cp')) return;
      var b = c.querySelector('.ds-copy__btn'), v = c.querySelector('.ds-copy__val'); if (!b) return;
      b.addEventListener('click', function () {
        var done = function () { c.classList.add('is-copied'); var old = b.getAttribute('aria-label'); b.setAttribute('aria-label', 'Copiato'); setTimeout(function () { c.classList.remove('is-copied'); b.setAttribute('aria-label', old); }, 1600); };
        try { W.navigator.clipboard.writeText(v.textContent.trim()).then(done, function () { selectText(v); done(); }); } catch (e) { selectText(v); done(); }
      });
    });
    function selectText(n) { try { var r = D.createRange(); r.selectNodeContents(n); var s = W.getSelection(); s.removeAllRanges(); s.addRange(r); } catch (e) {} }
    /* Modifica sul posto */
    $$('[data-inline]', root).forEach(function (w) {
      if (!once(w, 'ie')) return;
      var view = w.querySelector('.ds-inline'), edit = w.querySelector('.ds-inline-edit'), inp = edit && edit.querySelector('input'), txt = view && view.querySelector('.ds-inline__text');
      if (!view || !edit) return;
      var open = function () { view.hidden = true; edit.hidden = false; inp.value = txt.textContent; inp.focus(); inp.select(); };
      var close = function (save) { if (save && inp.value.trim()) txt.textContent = inp.value.trim(); edit.hidden = true; view.hidden = false; view.focus(); };
      view.addEventListener('click', open);
      view.addEventListener('keydown', function (e) { if (e.key === 'Enter') open(); });
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') close(true); if (e.key === 'Escape') close(false); });
      edit.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) close(b.hasAttribute('data-save')); });
    });
    /* PIN */
    $$('.ds-pinpad[data-pin]', root).forEach(function (p) {
      if (!once(p, 'pn')) return;
      var dots = D.getElementById(p.getAttribute('data-pin')), val = '';
      var draw = function () { $$('i', dots).forEach(function (d, i) { d.classList.toggle('is-on', i < val.length); }); };
      p.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var k = b.getAttribute('data-k');
        if (k === 'del') val = val.slice(0, -1); else if (k && val.length < 4) val += k;
        draw();
        if (val.length === 4) setTimeout(function () { if (val !== '2580') { dots.classList.add('is-error'); setTimeout(function () { dots.classList.remove('is-error'); val = ''; draw(); }, 500); } }, 150);
      });
      draw();
    });
    /* Conferma scritta: il bottone si accende quando il testo coincide */
    $$('[data-typeconfirm]', root).forEach(function (w) {
      if (!once(w, 'tc')) return;
      var want = w.getAttribute('data-typeconfirm'), inp = w.querySelector('input'), btn = w.querySelector('[data-confirm]');
      var upd = function () { btn.disabled = inp.value.trim() !== want; };
      inp.addEventListener('input', upd); upd();
    });
    /* Albero */
    $$('.ds-tree', root).forEach(function (t) {
      if (!once(t, 'tr')) return;
      t.addEventListener('click', function (e) {
        var row = e.target.closest('.ds-tree__row'); if (!row) return;
        var li = row.parentNode;
        if (li.hasAttribute('aria-expanded')) li.setAttribute('aria-expanded', String(li.getAttribute('aria-expanded') !== 'true'));
        $$('.ds-tree__row', t).forEach(function (r) { r.setAttribute('aria-selected', String(r === row)); });
      });
    });
    /* Gruppi a scelta singola: campioni, giorni della striscia, preset */
    $$('[data-single]', root).forEach(function (g) {
      if (!once(g, 'sg')) return;
      var attr = g.getAttribute('data-single') || 'aria-checked';
      g.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.disabled || !g.contains(b) || b.hasAttribute('data-skip')) return; $$('button:not([data-skip])', g).forEach(function (x) { x.setAttribute(attr, String(x === b)); }); });
    });
    /* Bottoni a interruttore: giorni della settimana */
    $$('[data-toggles]', root).forEach(function (g) {
      if (!once(g, 'tg')) return;
      g.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); });
    });
  }

  /* Grafico misto: barre (serie 0) e linea (serie 1) sullo stesso asse delle x, due assi y */
  function combo(host, o) {
    var NS = 'http://www.w3.org/2000/svg';
    var el = function (tag, a, p) { var n = D.createElementNS(NS, tag); for (var k in a) if (a[k] != null) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
    var W0 = o.width || (host.clientWidth > 200 ? Math.round(host.clientWidth) : 600), H0 = o.height || 240, m = { l: 44, r: 44, t: 12, b: 28 };
    host.innerHTML = ''; var s = el('svg', { viewBox: '0 0 ' + W0 + ' ' + H0, role: 'img' }, host);
    var g = { l: m.l, t: m.t, w: W0 - m.l - m.r, h: H0 - m.t - m.b }, n = o.labels.length;
    var nice = function (v) { var p = Math.pow(10, Math.floor(Math.log10(v || 1))), x = v / p; return (x <= 1 ? 1 : x <= 2 ? 2 : x <= 2.5 ? 2.5 : x <= 5 ? 5 : 10) * p; };
    var maxB = o.maxBars || nice(Math.max.apply(null, o.bars.data)), maxL = o.maxLine || nice(Math.max.apply(null, o.line.data)), ticks = 4;
    var fb = o.formatBars || function (v) { return v >= 1000 ? (v / 1000).toLocaleString('it-IT') + 'k' : String(v); }, fl = o.formatLine || function (v) { return String(v); };
    for (var i = 0; i <= ticks; i++) {
      var y = g.t + g.h - g.h * i / ticks;
      el('line', { x1: g.l, x2: g.l + g.w, y1: y, y2: y, class: 'c-grid' }, s);
      el('text', { x: g.l - 8, y: y + 4, 'text-anchor': 'end', class: 'c-axis' }, s).textContent = fb(maxB / ticks * i);
      el('text', { x: g.l + g.w + 8, y: y + 4, 'text-anchor': 'start', class: 'c-axis' }, s).textContent = fl(maxL / ticks * i);
    }
    var slot = g.w / n, bw = Math.min(30, slot * 0.5), r = Math.min(6, bw / 2.5);
    var pts = [];
    o.labels.forEach(function (lb, i) {
      var x0 = g.l + slot * i + slot / 2, v = o.bars.data[i], h = g.h * v / maxB, y = g.t + g.h - h;
      el('text', { x: x0, y: H0 - 8, 'text-anchor': 'middle', class: 'c-axis' }, s).textContent = lb;
      el('path', { d: 'M' + (x0 - bw / 2) + ',' + (y + h) + 'V' + (y + r) + 'a' + r + ',' + r + ' 0 0 1 ' + r + ',' + (-r) + 'H' + (x0 + bw / 2 - r) + 'a' + r + ',' + r + ' 0 0 1 ' + r + ',' + r + 'V' + (y + h) + 'Z', class: 'c-bar', style: '--c:' + (o.bars.color || 'var(--chart-1)') }, s);
      pts.push([x0, g.t + g.h - g.h * o.line.data[i] / maxL]);
    });
    var d = 'M' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join('L');
    el('path', { d: d, class: 'c-line c-line--over', style: '--c:' + (o.line.color || 'var(--chart-2)') }, s);
    pts.forEach(function (p) { el('circle', { cx: p[0], cy: p[1], r: 3.5, class: 'c-dot', style: '--c:' + (o.line.color || 'var(--chart-2)') }, s); });
    return s;
  }

  function install() {
    if (!W.Lumen) return false;
    if (W.Lumen.__more) return true;
    var base = W.Lumen.enhance;
    W.Lumen.enhance = function (r) { base(r); more(r); };
    W.Lumen.chart.combo = combo;
    W.Lumen.__more = true;
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { more(D); }); else more(D);
    return true;
  }
  if (D && !install()) D.addEventListener('DOMContentLoaded', install);
})(window);

/* Lumen · illustrazioni (Lumen.ill) · vetro su luce del brand, tutto dai token del tema.
   Lumen.ill.render(nome, misura, gioca) → stringa SVG · Lumen.ill.mount(radice) sostituisce i [data-ill]. */
(function (W) {
  'use strict';
  var VW = 160, VH = 128, uid = 0;

  var circ = function (cx, cy, r) { return 'M' + (cx - r) + ' ' + cy + 'a' + r + ' ' + r + ' 0 1 0 ' + (2 * r) + ' 0a' + r + ' ' + r + ' 0 1 0 ' + (-2 * r) + ' 0Z'; };
  var rr = function (x, y, w, h, r) { return 'M' + (x + r) + ' ' + y + 'H' + (x + w - r) + 'a' + r + ' ' + r + ' 0 0 1 ' + r + ' ' + r + 'V' + (y + h - r) + 'a' + r + ' ' + r + ' 0 0 1 ' + (-r) + ' ' + r + 'H' + (x + r) + 'a' + r + ' ' + r + ' 0 0 1 ' + (-r) + ' ' + (-r) + 'V' + (y + r) + 'a' + r + ' ' + r + ' 0 0 1 ' + r + ' ' + (-r) + 'Z'; };
  var bar = function (x, y, w, h) { h = h || 6; return '<rect class="ln" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) + '"/>'; };
  var dot = function (cx, cy, r, c) { return '<circle class="' + (c || 'ln') + '" cx="' + cx + '" cy="' + cy + '" r="' + (r || 5) + '"/>'; };
  var person = function (cx, cy, s) { s = s || 1; return '<circle class="ln" cx="' + cx + '" cy="' + (cy - 9 * s) + '" r="' + (9 * s) + '"/><path class="ln" d="M' + (cx - 15 * s) + ' ' + (cy + 17 * s) + 'a' + (15 * s) + ' ' + (13 * s) + ' 0 0 1 ' + (30 * s) + ' 0Z"/>'; };
  var g = function (d, body, cls) { return { glass: d, body: body || '', cls: cls || '' }; };
  var r = function (m) { return { raw: m }; };
  var whoosh = function (x, y) { x = x == null ? 12 : x; y = y == null ? 58 : y; return r('<path class="ln-s m-whoosh" stroke-width="3" d="M' + x + ' ' + y + 'H' + (x + 12) + '"/><path class="ln-s m-whoosh" style="animation-delay:.3s" stroke-width="3" d="M' + (x - 4) + ' ' + (y + 11) + 'H' + (x + 10) + '"/><path class="ln-s m-whoosh" style="animation-delay:.6s" stroke-width="3" d="M' + (x + 2) + ' ' + (y + 22) + 'H' + (x + 12) + '"/>'); };
  /* Scintilla di Lumen: stella a quattro punte d'accento, per gli esiti belli */
  var spark = function (cx, cy, s, d) { s = s || 1; return '<g transform="translate(' + cx + ' ' + cy + ') scale(' + s + ')"><path class="spark m-twinkle" style="animation-delay:' + (d || 0) + 's" d="M0 -7C.8 -2 2 -.8 7 0C2 .8 .8 2 0 7C-.8 2 -2 .8 -7 0C-2 -.8 -.8 -2 0 -7Z"/></g>'; };
  var sparks = function () { return r(spark(124, 30, 1) + spark(30, 34, .7, .8) + spark(136, 62, .55, 1.6)); };

  var star = function () { var p = ''; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, R = i % 2 ? 3 : 7.2; p += (i ? 'L' : 'M') + (R * Math.cos(a)).toFixed(2) + ' ' + (R * Math.sin(a)).toFixed(2); } return '<path class="on" d="' + p + 'Z"/>'; };
  var GL = {
    q: '<path class="on-s" stroke-width="2.6" d="M-4.2 -4.4a4.3 4.3 0 1 1 6.2 3.8c-1.4.7-2 1.5-2 3"/><circle class="on" cx="0" cy="6" r="1.6"/>',
    lock: '<path class="on-s" stroke-width="2.4" d="M-4.5 -1v-3.2a4.5 4.5 0 0 1 9 0V-1"/><rect class="on" x="-7.5" y="-1.5" width="15" height="11" rx="2.6"/><circle class="bdg" cx="0" cy="3.6" r="1.7"/>',
    check: '<path class="on-s" stroke-width="2.8" d="M-5 0l3.4 3.4L5.5 -4"/>',
    x: '<path class="on-s" stroke-width="2.8" d="M-4.5 -4.5L4.5 4.5M4.5 -4.5L-4.5 4.5"/>',
    excl: '<path class="on-s" stroke-width="2.8" d="M0 -6V1.5"/><circle class="on" cx="0" cy="6" r="1.7"/>',
    plus: '<path class="on-s" stroke-width="2.8" d="M0 -6V6M-6 0H6"/>',
    pause: '<path class="on-s" stroke-width="2.8" d="M-3 -5V5M3 -5V5"/>',
    clock: '<circle class="on-s" stroke-width="2.2" r="6.8"/><path class="on-s" stroke-width="2.2" d="M0 -3.6V0L2.8 2"/>',
    up: '<path class="on-s" stroke-width="2.8" d="M0 6V-6M-5 -1L0 -6L5 -1"/>',
    down: '<path class="on-s" stroke-width="2.8" d="M0 -6V6M-5 1L0 6L5 1"/>',
    ban: '<circle class="on-s" stroke-width="2.4" r="6.5"/><path class="on-s" stroke-width="2.4" d="M-4.6 -4.6L4.6 4.6"/>',
    star: star()
  };
  /* Bollino: pieno di primario; «gold» per i traguardi di valore */
  var badge = function (k, cx, cy, rad, tone) { cx = cx == null ? 112 : cx; cy = cy == null ? 96 : cy; rad = rad || 14; return r('<g transform="translate(' + cx + ' ' + cy + ')"><g class="badge' + (tone ? ' badge--' + tone : '') + '"><circle class="ring" r="' + (rad + 3.5) + '" stroke-width="1"/><circle class="bdg" r="' + rad + '"/>' + GL[k] + '</g></g>'); };

  var P = {
    list: function (rows) { rows = rows || 3; return g(rr(30, 22, 82, 84, 13), [42, 62, 82].slice(0, rows).map(function (y, i) { return dot(46, y, 6) + bar(58, y - 3, [40, 32, 22][i]); }).join(''), 'm-main'); },
    checklist: function (done) { return g(rr(30, 22, 82, 84, 13), [42, 62, 82].map(function (y, i) { return (done ? '<circle class="bdg" cx="46" cy="' + y + '" r="6.5"/><path class="on-s" stroke-width="2" d="M43 ' + y + 'l2.2 2.2 4-4.4"/>' : '<circle class="ln-s" stroke-width="2" cx="46" cy="' + y + '" r="6"/>') + bar(58, y - 3, [40, 30, 22][i]); }).join(''), 'm-main'); },
    timeline: function () { return g(rr(30, 22, 82, 84, 13), '<path class="ln-s" stroke-width="2" d="M46 40V86"/>' + [40, 63, 86].map(function (y, i) { return dot(46, y, 5) + bar(58, y - 3, [36, 28, 20][i]); }).join(''), 'm-main'); },
    doc: function (body, x) { x = x || 0; return g('M' + (52 + x) + ' 26H' + (84 + x) + 'L' + (102 + x) + ' 44V94a12 12 0 0 1-12 12H' + (52 + x) + 'a12 12 0 0 1-12-12V38a12 12 0 0 1 12-12Z', '<path class="fold" d="M' + (84 + x) + ' 26V38a6 6 0 0 0 6 6H' + (102 + x) + 'Z"/>' + (body || bar(50 + x, 54, 30) + bar(50 + x, 66, 40) + bar(50 + x, 78, 24)), 'm-main'); },
    invoice: function () { return P.doc(bar(50, 52, 22) + bar(50, 62, 36) + bar(50, 72, 30) + '<rect class="fold" x="66" y="86" width="26" height="8" rx="4"/>'); },
    ghostDoc: function () { return r('<rect class="dash" x="66" y="16" width="56" height="72" rx="10" stroke-width="2"/>'); },
    envelope: function (sheet) { var a = []; if (sheet) a.push(g(rr(46, 22, 54, 46, 8), bar(56, 33, 26, 5) + bar(56, 43, 34, 5), 'm-main')); a.push(g(rr(30, 44, 86, 58, 11), '<path class="ln-s" stroke-width="2.6" d="M36 52l37 26 37-26"/>', 'm-main')); return a; },
    folder: function () { return [g('M40 30H60a6 6 0 0 1 4.6 2.2L70 38H106a10 10 0 0 1 10 10V60H30V40a10 10 0 0 1 10-10Z', '', 'm-main'), g(rr(30, 48, 86, 58, 10), bar(44, 64, 26), 'm-main')]; },
    tray: function () { return g('M40 34H106L120 76V96a10 10 0 0 1-10 10H36a10 10 0 0 1-10-10V76Z', '<path class="ln-s" stroke-width="2.4" d="M27 76H52l6 10H88l6-10H119"/>', 'm-main'); },
    bell: function () { return g('M73 26a5 5 0 0 1 10 0v1.5a22 22 0 0 1 18 21.5v18l8 11a3 3 0 0 1-2.4 4.8H49.4a3 3 0 0 1-2.4-4.8l8-11V49a22 22 0 0 1 18-21.5Z', '<path class="acc-s" stroke-width="4" d="M71 89a7 7 0 0 0 14 0"/>', 'm-bell'); },
    chat: function () { return [g('M40 26H86a12 12 0 0 1 12 12V58a12 12 0 0 1-12 12H54l-12 10V70a12 12 0 0 1-14-12V38a12 12 0 0 1 12-12Z', bar(40, 40, 40) + bar(40, 52, 28), 'm-main'), g('M72 62H118a10 10 0 0 1 10 10V86a10 10 0 0 1-10 10V104l-10-8H72a10 10 0 0 1-10-10V72a10 10 0 0 1 10-10Z', bar(74, 76, 32), 'm-main')]; },
    userCard: function () { return g(rr(30, 24, 84, 80, 13), person(72, 62, 1.15), 'm-main'); },
    userRound: function () { return g(circ(72, 62, 36), person(72, 66, 1.1), 'm-main'); },
    twoUsers: function () { return [g(rr(20, 20, 66, 62, 12), person(53, 52, .8), 'm-main'), g(rr(50, 42, 66, 62, 12), person(83, 74, .8), 'm-main')]; },
    box: function (tape) { if (tape == null) tape = true; return [g('M38 52L52 32H122L108 52Z', '', 'm-main'), g('M108 52L122 32V84L108 104Z', '', 'm-main'), g(rr(38, 52, 70, 52, 6), tape ? '<rect class="fold" x="64" y="52" width="16" height="18"/>' : '', 'm-main')]; },
    cart: function () { return [r('<path class="acc-s" stroke-width="4" d="M18 30H30L36 40"/>'), g('M36 40H124L114 80a7 7 0 0 1-6.8 5.4H52a7 7 0 0 1-6.8-5.4Z', '<path class="ln-s" stroke-width="2.4" d="M50 54H110M54 68H104"/>', 'm-main'), r('<circle class="acc" cx="58" cy="98" r="6.5"/><circle class="acc" cx="102" cy="98" r="6.5"/>')]; },
    calendar: function (hl) { var cells = ''; for (var i = 0; i < 4; i++) for (var j = 0; j < 3; j++) cells += '<rect class="ln" x="' + (40 + i * 17) + '" y="' + (56 + j * 14) + '" width="12" height="7" rx="3.5"/>'; return g(rr(30, 28, 84, 76, 12), '<path class="fold" d="M30 40a12 12 0 0 1 12-12H102a12 12 0 0 1 12 12V46H30Z"/>' + cells + (hl ? '<rect class="acc-s" x="54" y="67" width="18" height="13" rx="5" stroke-width="2.2"/>' : '') + '<path class="acc-s" stroke-width="4" d="M50 22V34M94 22V34"/>', 'm-main'); },
    chart: function (kind) { return g(rr(28, 24, 88, 80, 13), kind === 'empty' ? '<path class="ln-s" stroke-width="2" stroke-dasharray="3 5" d="M40 46H104M40 64H104"/><path class="ln-s" stroke-width="2.4" d="M40 88H104"/>' : kind === 'flat' ? '<path class="ln-s" stroke-width="2.4" d="M40 88H104"/>' + [44, 58, 72, 86].map(function (x) { return '<rect class="ln" x="' + x + '" y="82" width="9" height="6" rx="2"/>'; }).join('') : '<path class="ln-s" stroke-width="2.4" d="M40 88H104"/>' + [[44, 20], [58, 34], [72, 14], [86, 44]].map(function (a) { return '<rect class="ln" x="' + a[0] + '" y="' + (88 - a[1]) + '" width="10" height="' + a[1] + '" rx="3"/>'; }).join(''), 'm-main'); },
    clock: function () { return g(circ(72, 64, 38), [[72, 34], [102, 64], [72, 94], [42, 64]].map(function (a) { return dot(a[0], a[1], 2.6); }).join('') + '<g transform="translate(72 64)"><g class="m-spin"><path class="acc-s" stroke-width="4" d="M0 0V-20"/></g></g><path class="acc-s" stroke-width="4" d="M72 64L86 72"/>' + dot(72, 64, 4, 'acc'), 'm-main'); },
    shield: function () { return g('M72 20L106 32V58c0 22-15 38-34 48c-19-10-34-26-34-48V32Z', '<path class="ln-s" stroke-width="2.4" d="M72 32L96 40.5V58c0 15-9.5 27-24 35"/>', 'm-main'); },
    phone: function (dots) { return g(rr(50, 16, 46, 94, 11), '<rect class="ln" x="64" y="23" width="18" height="4" rx="2"/>' + (dots ? [61, 69, 77, 85].map(function (x) { return dot(x, 62, 3); }).join('') + bar(60, 74, 26, 5) : bar(58, 46, 30) + bar(58, 58, 22)), 'm-main'); },
    card: function () { return g(rr(24, 34, 96, 62, 11), '<rect class="fold" x="24" y="48" width="96" height="11"/><rect class="chip-g" x="36" y="68" width="17" height="12" rx="3"/>' + bar(36, 85, 40, 5), 'm-main'); },
    browser: function (body) { return g(rr(22, 24, 100, 76, 12), '<path class="ln-s" stroke-width="1.6" d="M22 38H122"/>' + dot(32, 31, 2.6) + dot(40, 31, 2.6) + dot(48, 31, 2.6) + (body || bar(36, 52, 46) + bar(36, 64, 60) + bar(36, 76, 34)), 'm-main'); },
    cloud: function (inner) { return g('M44 94a20 20 0 0 1 0-40a28 28 0 0 1 52-6a22 22 0 0 1 10 46Z', inner || '', 'm-main'); },
    trash: function () { return [r('<path class="acc-s" stroke-width="4" d="M62 30V25H82V30"/>'), g(rr(34, 30, 76, 11, 5), '', 'm-main'), g('M42 46H102L97 98a9 9 0 0 1-9 8H56a9 9 0 0 1-9-8Z', '<path class="ln-s" stroke-width="3" d="M62 58V94M72 58V94M82 58V94"/>', 'm-main')]; },
    archive: function () { return [g(rr(30, 48, 84, 56, 9), '<rect class="fold" x="60" y="60" width="24" height="8" rx="4"/>', 'm-main'), g(rr(24, 30, 96, 20, 7), '', 'm-main')]; },
    receipt: function () { return g('M40 20H104V102l-8-6-8 6-8-6-8 6-8-6-8 6-8-6-8 6Z', bar(50, 34, 24) + bar(50, 46, 40) + bar(50, 58, 32) + '<rect class="fold" x="72" y="74" width="22" height="7" rx="3.5"/>', 'm-main'); },
    input: function () { return [r('<rect class="dash" x="22" y="86" width="80" height="16" rx="8" stroke-width="2"/>'), g(rr(18, 46, 116, 32, 16), '<circle class="acc-s" cx="38" cy="62" r="6.5" stroke-width="3"/><path class="acc-s" stroke-width="3" d="M43 67L47 71"/><rect class="acc m-blink" x="58" y="54" width="2.8" height="16" rx="1.4"/>', 'm-main')]; },
    nodes: function () { return [r('<path class="dash" stroke-width="3" d="M52 64H92" style="opacity:.7"/>'), g(circ(40, 64, 20), '<rect class="ln" x="32" y="56" width="16" height="16" rx="4"/>', 'm-main'), g(circ(104, 64, 20), '<circle class="ln" cx="104" cy="64" r="8"/>', 'm-main')]; },
    medal: function () { return g(circ(72, 62, 38), '<path class="acc-s m-draw" stroke-width="7" d="M55 62l11 11l22-22"/>', 'm-main'); },
    magnifier: function (cx, cy) { cx = cx || 106; cy = cy || 80; return [r('<g class="m-swing"><path class="acc-s" stroke-width="8" d="M' + (cx + 13.5) + ' ' + (cy + 13.5) + 'L' + (cx + 25) + ' ' + (cy + 25) + '"/>'), g(circ(cx, cy, 19), '<path class="ln-s" stroke-width="2.4" d="M' + (cx - 10.5) + ' ' + (cy - 6) + 'a12 12 0 0 1 8-6"/>'), r('<circle class="acc-s" cx="' + cx + '" cy="' + cy + '" r="19" stroke-width="4.5"/></g>')]; },
    funnel: function () { var d = 'M84 56H132a3 3 0 0 1 2.2 5L114 82V100a3 3 0 0 1-1.6 2.6l-8 4a2 2 0 0 1-2.9-1.8V82L82 61a3 3 0 0 1 2-5Z'; return [r('<g class="m-swing">'), g(d, ''), r('<path class="acc-s" stroke-width="4" d="' + d + '"/></g>')]; },
    clip: function () { return [r('<rect class="dash" x="24" y="22" width="96" height="84" rx="14" stroke-width="2"/>'), g(rr(48, 34, 48, 60, 8), bar(56, 70, 24) + bar(56, 80, 16), 'm-main'), r('<path class="acc-s m-swing" stroke-width="4" d="M86 44V78a10 10 0 0 1-20 0V38a7 7 0 0 1 14 0V76a3.5 3.5 0 0 1-7 0V50"/>')]; },
    ticket: function () { return g('M30 38a10 10 0 0 1 10-10H104a10 10 0 0 1 10 10V54a10 10 0 0 0 0 20V90a10 10 0 0 1-10 10H40a10 10 0 0 1-10-10V74a10 10 0 0 0 0-20Z', '<path class="ln-s" stroke-width="2" stroke-dasharray="3 5" d="M86 34V94"/>' + bar(42, 48, 30) + bar(42, 60, 22) + bar(42, 78, 34), 'm-main'); }
  };
  var B = function () { var o = []; for (var i = 0; i < arguments.length; i++) o = o.concat(arguments[i]); return o; };

  var BL = { def: [[60, 50, 30, 0], [108, 86, 20, 1]], low: [[64, 62, 32, 0], [106, 40, 18, 1]] };
  /* [nome, titolo, frase tipo, tipo, disegno, luci] */
  var GROUPS = [
    ['Ricerca e filtri', [
      ['search-empty', 'Nessun risultato', 'Nessun risultato per «…»', 'Vuoto', function () { return B(P.list(), P.magnifier()); }],
      ['filter-empty', 'Nessun risultato con questi filtri', 'Prova con meno filtri', 'Vuoto', function () { return B(P.list(), P.funnel()); }],
      ['search-start', 'Ricerca da iniziare', 'Scrivi un nome, un luogo, un codice', 'Primo uso', function () { return B(P.input()); }],
      ['search-recent', 'Nessuna ricerca recente', 'Le ultime ricerche compaiono qui', 'Vuoto', function () { return B(P.list(), badge('clock')); }]]],
    ['Persone e catalogo', [
      ['registry-missing', 'Non è in elenco', '«…» non è tra i contatti', 'Vuoto', function () { return B(P.userCard(), badge('q')); }],
      ['clients-first', 'Nessun cliente ancora', 'Aggiungi il primo cliente', 'Primo uso', function () { return B(P.userCard(), badge('plus')); }],
      ['suppliers-first', 'Nessun fornitore ancora', 'Aggiungi il primo fornitore', 'Primo uso', function () { return B(P.box(), badge('plus', 116, 98)); }],
      ['contact-not-found', 'Contatto non trovato', 'Questo contatto non si trova', 'Errore', function () { return B(P.userRound(), badge('x', 104, 92)); }],
      ['item-not-found', 'Prodotto non trovato', 'Questo prodotto non è a catalogo', 'Vuoto', function () { return B(P.box(), badge('q', 116, 98)); }],
      ['duplicate', 'Possibile doppione', 'C\'è già qualcuno con questa email', 'Avviso', function () { return B(P.twoUsers(), badge('excl', 116, 100)); }]]],
    ['Documenti e file', [
      ['doc-missing', 'Documento mancante', 'Manca il certificato medico', 'Avviso', function () { return B(r('<rect class="dash" x="42" y="22" width="62" height="82" rx="12" stroke-width="2.4" style="opacity:.7"/>'), r(bar(54, 50, 30) + bar(54, 62, 38)), badge('up', 102, 96)); }],
      ['doc-not-found', 'Documento non trovato', 'Questo documento non si trova', 'Errore', function () { return B(P.ghostDoc(), P.doc(), badge('q', 101, 98)); }],
      ['invoice-not-found', 'Ricevuta non trovata', 'La ricevuta 0142 non si trova', 'Errore', function () { return B(P.invoice(), badge('q', 101, 98)); }],
      ['invoices-first', 'Nessuna ricevuta', 'Le ricevute compaiono qui', 'Primo uso', function () { return B(P.invoice(), badge('plus', 101, 98)); }],
      ['attachments-empty', 'Nessun allegato', 'Trascina qui i file', 'Vuoto', function () { return B(P.clip()); }],
      ['folder-empty', 'Cartella vuota', 'Questa cartella è vuota', 'Vuoto', function () { return B(P.folder()); }],
      ['upload-failed', 'Caricamento non riuscito', 'Il file non si è caricato', 'Errore', function () { return B(P.cloud('<path class="acc-s" stroke-width="4" d="M74 84V64M65 72l9-9 9 9"/>'), badge('x', 110, 94)); }],
      ['format-unsupported', 'Formato non supportato', 'Questo formato non si può caricare', 'Errore', function () { return B(P.doc('<rect class="fold" x="50" y="54" width="22" height="12" rx="4"/>' + bar(50, 74, 36) + bar(50, 84, 24)), badge('ban', 101, 98)); }],
      ['file-too-large', 'File troppo grande', 'Il file supera i 20 MB', 'Errore', function () { return B(r('<rect class="dash" x="30" y="14" width="88" height="100" rx="14" stroke-width="2"/>'), P.doc(), badge('excl', 101, 98)); }],
      ['sign-pending', 'Firma in attesa', 'Il modulo aspetta la tua firma', 'Avviso', function () { return B(P.doc(bar(50, 50, 30) + bar(50, 60, 40) + '<path class="acc-s m-draw" stroke-width="3" d="M50 84c4-8 8-8 10 0s6 8 10 0 6-6 10 0"/>'), badge('clock', 101, 98)); }],
      ['archive-empty', 'Archivio vuoto', 'Le cose archiviate compaiono qui', 'Vuoto', function () { return B(P.archive()); }],
      ['trash-empty', 'Cestino vuoto', 'Il cestino è vuoto', 'Vuoto', function () { return B(P.trash()); }]]],
    ['Email e messaggi', [
      ['mail-sent', 'Email inviata', 'Email inviata a …', 'Esito', function () { return B(whoosh(), P.envelope(false), badge('check', 114, 98, 15)); }],
      ['mail-recovery', 'Email di recupero inviata', 'Ti abbiamo scritto', 'Esito', function () { return B(whoosh(), P.envelope(true), badge('lock', 114, 98, 15)); }, BL.low],
      ['mail-verify', 'Conferma l\'email', 'Apri il link che ti abbiamo mandato', 'Avviso', function () { return B(P.envelope(true), badge('excl', 114, 98, 15)); }, BL.low],
      ['invite-sent', 'Invito inviato', 'Invito inviato a …', 'Esito', function () { return B(whoosh(), P.envelope(false), r('<g class="m-main">' + person(73, 80, .5) + '</g>'), badge('plus', 114, 98, 15)); }],
      ['mail-bounced', 'Email non arrivata', 'L\'email a … non è arrivata', 'Errore', function () { return B(P.envelope(false), badge('x', 114, 98, 15)); }],
      ['inbox-empty', 'Nessun messaggio', 'Le conversazioni compaiono qui', 'Vuoto', function () { return B(P.tray()); }, BL.low],
      ['notifications-empty', 'Nessuna notifica', 'Nessuna notifica per ora', 'Vuoto', function () { return B(P.bell()); }],
      ['all-read', 'Tutto letto', 'Hai letto tutto', 'Esito', function () { return B(P.bell(), badge('check', 106, 90)); }],
      ['comments-first', 'Nessun commento', 'Scrivi il primo commento', 'Primo uso', function () { return B(P.chat(), badge('plus', 36, 96, 13)); }]]],
    ['Accesso e sicurezza', [
      ['code-sent', 'Codice inviato', 'Ti abbiamo mandato un codice', 'Esito', function () { return B(whoosh(24, 50), P.phone(true), badge('check', 100, 98)); }],
      ['password-updated', 'Password aggiornata', 'Usala dal prossimo accesso', 'Esito', function () { return B(P.shield(), badge('check', 104, 94)); }],
      ['link-expired', 'Link scaduto', 'Questo link è scaduto', 'Errore', function () { return B(P.browser(), badge('clock', 118, 96)); }],
      ['session-expired', 'Sessione scaduta', 'Rientra per continuare', 'Avviso', function () { return B(P.clock(), badge('lock', 104, 96)); }],
      ['access-denied', 'Accesso non consentito', 'Questa pagina non è tra i tuoi permessi', 'Errore', function () { return B(P.shield(), badge('x', 104, 94)); }],
      ['account-locked', 'Account bloccato', 'Troppi tentativi: riprova tra 15 minuti', 'Errore', function () { return B(P.shield(), badge('lock', 104, 94)); }],
      ['new-device', 'Nuovo accesso', 'Nuovo accesso da un iPhone', 'Avviso', function () { return B(P.phone(false), badge('excl', 100, 98)); }]]],
    ['Esiti', [
      ['done', 'Fatto', 'Tutto è andato a buon fine', 'Esito', function () { return B(P.medal(), sparks()); }],
      ['payment-ok', 'Pagamento riuscito', 'Pagato: ti mandiamo la ricevuta', 'Esito', function () { return B(P.card(), badge('check', 116, 96), sparks()); }],
      ['payment-failed', 'Pagamento non riuscito', 'Il pagamento non è passato', 'Errore', function () { return B(P.card(), badge('x', 116, 96)); }],
      ['booking-ok', 'Prenotazione fatta', 'Ci sei: ti aspettiamo', 'Esito', function () { return B(P.ticket(), badge('check', 116, 98), sparks()); }],
      ['export-ready', 'File pronto', 'Il file è pronto da scaricare', 'Esito', function () { return B(P.doc(), badge('down', 101, 98)); }],
      ['import-done', 'Importazione completata', '1.284 righe importate', 'Esito', function () { return B(P.list(), badge('check')); }],
      ['import-errors', 'Importazione con errori', '12 righe da correggere', 'Avviso', function () { return B(P.list(), badge('excl')); }],
      ['approval-pending', 'In attesa di conferma', 'Lo staff ti risponde a breve', 'Avviso', function () { return B(P.userCard(), badge('clock')); }],
      ['deleted', 'Eliminato', 'Spostato nel cestino', 'Esito', function () { return B(P.trash(), badge('check', 108, 98)); }]]],
    ['Calendario e attività', [
      ['today-empty', 'Niente in programma oggi', 'Nessun appuntamento oggi', 'Vuoto', function () { return B(P.calendar(true)); }],
      ['period-empty', 'Settimana libera', 'Niente in calendario questa settimana', 'Vuoto', function () { return B(P.calendar(false)); }],
      ['tasks-first', 'Nessuna attività', 'Le attività compaiono qui', 'Primo uso', function () { return B(P.checklist(false), badge('plus')); }],
      ['all-done', 'Tutto fatto', 'Hai chiuso tutto', 'Esito', function () { return B(P.checklist(true), badge('star', 112, 96, 14, 'gold'), sparks()); }],
      ['deadlines-empty', 'Nessuna scadenza', 'Nessuna scadenza nei prossimi 30 giorni', 'Vuoto', function () { return B(P.calendar(false), badge('clock', 112, 98)); }],
      ['tickets-empty', 'Nessun biglietto', 'I tuoi biglietti compaiono qui', 'Vuoto', function () { return B(P.ticket()); }]]],
    ['Ordini e vendite', [
      ['orders-first', 'Nessun ordine', 'Gli ordini compaiono qui', 'Primo uso', function () { return B(P.receipt(), badge('plus', 104, 98)); }],
      ['cart-empty', 'Carrello vuoto', 'Il carrello è vuoto', 'Vuoto', function () { return B(P.cart()); }],
      ['shipping-empty', 'Nessuna spedizione', 'Nessuna spedizione in viaggio', 'Vuoto', function () { return B(whoosh(8, 62), P.box(false)); }],
      ['order-shipped', 'Ordine spedito', 'Arriva giovedì', 'Esito', function () { return B(whoosh(8, 62), P.box(), badge('check', 116, 98)); }],
      ['out-of-stock', 'Esaurito', 'Esaurito: mettiti in lista', 'Avviso', function () { return B(P.box(false), badge('excl', 116, 98)); }]]],
    ['Dati', [
      ['chart-empty', 'Nessun dato', 'Ancora nessun dato per questo grafico', 'Vuoto', function () { return B(P.chart('empty')); }],
      ['report-empty', 'Periodo vuoto', 'Nessun movimento in questo periodo', 'Vuoto', function () { return B(P.chart('flat'), badge('q', 114, 98)); }],
      ['history-empty', 'Nessuno storico', 'Le modifiche compaiono qui', 'Vuoto', function () { return B(P.timeline()); }]]],
    ['Sistema e connessione', [
      ['offline', 'Sei offline', 'Sei senza connessione', 'Errore', function () { return B(P.cloud(), badge('ban', 110, 94)); }],
      ['not-found-404', 'Pagina non trovata', 'Questa pagina non esiste', 'Errore', function () { return B(P.browser(bar(36, 52, 40) + '<rect class="dash" x="36" y="64" width="72" height="22" rx="6" stroke-width="2"/>'), badge('q', 118, 96)); }],
      ['page-error', 'Pagina non caricata', 'Questa pagina non si è caricata', 'Errore', function () { return B(P.browser(), badge('x', 118, 96)); }],
      ['maintenance', 'Manutenzione', 'Torniamo alle 22:00', 'Avviso', function () { return B(P.browser(), badge('pause', 118, 96)); }],
      ['plan-upgrade', 'Nel piano Pro', 'Questa funzione è nel piano Pro', 'Avviso', function () { return B(P.browser(), badge('star', 118, 96, 14, 'gold')); }],
      ['integration-connect', 'Da collegare', 'Collega il calendario per vederlo qui', 'Primo uso', function () { return B(P.nodes(), badge('plus', 72, 64, 12)); }],
      ['update-available', 'Aggiornamento disponibile', 'C\'è una versione nuova', 'Avviso', function () { return B(P.phone(false), badge('up', 100, 98)); }]]]
  ];
  var INDEX = {};
  GROUPS.forEach(function (gr) { gr[1].forEach(function (c) { INDEX[c[0]] = c; }); });

  function render(name, size, play) {
    var c = INDEX[name]; if (!c) return '';
    var layers = c[4](), bl = c[5] || BL.def, id = 'li' + (++uid);
    size = size || 120;
    var blobs = bl.map(function (b) { return '<circle class="blob b' + b[3] + '" cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '"/>'; }).join('');
    var fr = 'filterUnits="userSpaceOnUse" x="-40" y="-40" width="' + (VW + 80) + '" height="' + (VH + 80) + '"';
    var defs = '<filter id="' + id + 'b" ' + fr + '><feGaussianBlur stdDeviation="13"/></filter>' +
      '<filter id="' + id + 'f" ' + fr + '><feGaussianBlur stdDeviation="16"/></filter>' +
      '<filter id="' + id + 's" ' + fr + '><feGaussianBlur stdDeviation="5"/></filter>' +
      '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="st-hi"/><stop offset=".55" class="st-lo"/><stop offset="1" class="st-hi2"/></linearGradient>' +
      '<linearGradient id="' + id + 'h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sh-a"/><stop offset=".45" class="sh-b"/></linearGradient>';
    var body = '<g class="halo" filter="url(#' + id + 'b)">' + blobs + '</g>';
    layers.forEach(function (L, i) {
      if (L.raw != null) { body += L.raw; return; }
      var cp = id + 'c' + i;
      defs += '<clipPath id="' + cp + '"><path d="' + L.glass + '"/></clipPath>';
      body += '<g class="' + L.cls + '">' +
        '<path class="g-shadow" d="' + L.glass + '" transform="translate(0 5)" filter="url(#' + id + 's)"/>' +
        '<g clip-path="url(#' + cp + ')"><g class="frost" filter="url(#' + id + 'f)">' + blobs + '</g><rect class="g-fill" x="-20" y="-20" width="' + (VW + 40) + '" height="' + (VH + 40) + '"/><rect x="-20" y="-20" width="' + (VW + 40) + '" height="' + (VH + 40) + '" fill="url(#' + id + 'h)"/></g>' +
        '<path class="g-edge" d="' + L.glass + '" stroke-width="1.6"/><path d="' + L.glass + '" fill="none" stroke="url(#' + id + 'g)" stroke-width="1.2"/>' + L.body + '</g>';
    });
    var h = Math.round(size * VH / VW);
    return '<svg class="ds-ill' + (play === false ? '' : play === 'hover' ? ' is-hover' : ' is-play') + '" data-name="' + name + '" viewBox="0 0 ' + VW + ' ' + VH + '" width="' + size + '" height="' + h + '" aria-hidden="true" focusable="false"><defs>' + defs + '</defs>' + body + '</svg>';
  }
  /* Regola di default: si muovono sempre. data-play="false" (o data-static) le ferma, data-play="hover" le muove al passaggio. */
  function playOf(el) {
    var p = el.getAttribute('data-play');
    if (el.hasAttribute('data-static') || p === 'false' || p === 'off') return false;
    return p === 'hover' ? 'hover' : true;
  }
  function hover(el) {
    var host = el.closest('a,button,[tabindex],.ds-glass') || el.parentNode || el;
    if (host.__lumenIll) return; host.__lumenIll = true;
    var go = function () { host.querySelectorAll('svg.ds-ill.is-hover').forEach(function (s) { s.classList.remove('is-play'); void s.getBoundingClientRect(); s.classList.add('is-play'); }); };
    var stop = function () { host.querySelectorAll('svg.ds-ill.is-hover').forEach(function (s) { s.classList.remove('is-play'); }); };
    host.addEventListener('mouseenter', go); host.addEventListener('mouseleave', stop);
    host.addEventListener('focusin', go); host.addEventListener('focusout', stop);
  }
  function mount(root) {
    root = root || document;
    /* Regola di default: un vuoto senza disegno prende folder-empty. */
    root.querySelectorAll('.ds-empty__art:not([data-ill])').forEach(function (el) {
      if (el.children.length || el.textContent.trim()) return;
      el.setAttribute('data-ill', 'folder-empty'); el.classList.add('ds-empty__art--ill');
    });
    root.querySelectorAll('[data-ill]').forEach(function (el) {
      if (el.querySelector('svg.ds-ill')) return;
      var play = playOf(el);
      el.innerHTML = render(el.getAttribute('data-ill'), +(el.getAttribute('data-size') || 120), play);
      if (play === 'hover') hover(el);
    });
  }
  var api = { groups: GROUPS, render: render, mount: mount, names: Object.keys(INDEX) };
  W.LumenIll = api;
  if (W.Lumen) W.Lumen.ill = api;
  if (W.document) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { if (W.Lumen) W.Lumen.ill = api; mount(); }); else mount(); }
})(window);

/* Lumen · regole di default (vedi default.md): ciò che esce senza scrivere niente. Solo lettura. */
(function (W) {
  'use strict';
  if (!W.Lumen || W.Lumen.DEFAULTS) return;
  W.Lumen.DEFAULTS = Object.freeze({
    theme: 'dark',
    root: 'ds ds-backdrop',
    primary: '#C0202C',
    illustration: { play: true, size: 120, empty: 'folder-empty' },
    emptyState: { illustration: 'folder-empty', play: true },
    toast: { phone: 'bottom', desktop: 'top', duration: 4000, durationWithAction: 8000 },
    button: { variant: 'secondary', size: 48 },
    modal: { width: 480 },
    waits: { none: 300, phrase: 2000, slow: 10000 }
  });
})(window);

/* ===== Lumen · Tab in vetro: la pillola scivola da una scheda all'altra ===== */
(function () {
  if (typeof document === "undefined" || typeof MutationObserver === "undefined") return;
  var SEL = ".ds-utab, .ds-tab", last = new WeakMap();
  function keep(list) { var s = list && list.querySelector('[aria-selected="true"]'); if (s) { var r = s.getBoundingClientRect(); last.set(list, { l: r.left, w: r.width }); } }
  function moved(tab) {
    var list = tab.parentElement; if (!list || tab.getAttribute("aria-selected") !== "true") return;
    var prev = last.get(list), r = tab.getBoundingClientRect();
    var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prev && r.width && !calm && Math.abs(prev.l - r.left) > 1) {
      tab.style.setProperty("--tg-dx", (prev.l - r.left) + "px");
      tab.style.setProperty("--tg-sx", (prev.w / r.width).toFixed(3));
      tab.classList.remove("is-tg-move"); void tab.offsetWidth; tab.classList.add("is-tg-move");
    }
    last.set(list, { l: r.left, w: r.width });
  }
  new MutationObserver(function (ms) { ms.forEach(function (m) { var t = m.target; if (t.matches && t.matches(SEL)) moved(t); }); })
    .observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ["aria-selected"] });
  function grab(e) { var t = e.target && e.target.closest && e.target.closest(SEL); if (t) keep(t.parentElement); }
  document.addEventListener("pointerdown", grab, true);
  document.addEventListener("keydown", function () { var t = document.activeElement; if (t && t.matches && t.matches(SEL)) keep(t.parentElement); }, true);
  if (window.Lumen) window.Lumen.tabGlass = { variant: "B", note: "Pillola di vetro con luce del primario che scorre lenta" };
})();
