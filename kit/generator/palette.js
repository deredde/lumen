// palette.js — algoritmo colore del design system.
// Un solo input (il colore primario delle CTA) -> tutta la palette, in OKLCH, con il contrasto WCAG verificato.
// ES module senza dipendenze: gira in Node (generate.mjs) e nel browser (demo).

export const VERSION = '2.0.0';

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
export function maxChroma(L, H) {
  let lo = 0, hi = 0.4;
  for (let i = 0; i < 22; i++) {
    const mid = (lo + hi) / 2;
    if (inGamut(L, mid, H)) lo = mid; else hi = mid;
  }
  return lo;
}

/** Colore OKLCH con la croma riportata dentro sRGB (tinta e luminosità restano). */
export function color(L, C, H, a = 1) {
  L = Math.min(1, Math.max(0, L));
  const c = Math.min(Math.max(0, C), maxChroma(L, wrap(H)));
  return { L, C: c, H: wrap(H), a };
}

export function parseColor(input) {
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
export function rgb(c) {
  return oklchToLin(c.L, c.C, c.H).map((v) => clamp01(toGam(clamp01(v))));
}

export function hex(c) {
  return '#' + rgb(c).map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
}

export function css(c) {
  const a = c.a < 1 ? ` / ${+c.a.toFixed(3)}` : '';
  return `oklch(${c.L.toFixed(3)} ${c.C.toFixed(3)} ${c.C ? c.H.toFixed(1) : '0'}${a})`;
}

const lum = (rgbv) => {
  const [r, g, b] = rgbv.map(toLin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** Rapporto di contrasto WCAG 2 fra due colori sRGB (gamma). */
export function ratio(a, b) {
  const la = lum(a), lb = lum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Fonde un colore con trasparenza sopra un fondo (come fa il browser, in sRGB gamma). */
export function over(c, bgRgb) {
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

export const DEFAULTS = {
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

export function generate(userCfg = {}) {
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

export const FOUNDATION = {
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
export function themeDecls(result, mode, indent = '  ') {
  const { tokens } = result.themes[mode];
  const L = [`${indent}color-scheme: ${mode};`];
  for (const [k, v] of Object.entries(tokens)) L.push(`${indent}--${k}: ${css(v)};`);
  for (const [k, v] of Object.entries(shadows(tokens, mode === 'dark'))) L.push(`${indent}--${k}: ${v};`);
  return L.join('\n');
}

export function cssVars(result, { selectorFor } = {}) {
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
export function tailwindTheme(result) {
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
export function tokensJson(result) {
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

export function contrastReport(result) {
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
