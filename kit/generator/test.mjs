// node generator/test.mjs — prova l'algoritmo su colori campione e su 5.000 colori casuali.
import { generate } from './palette.js';
const fixed = ['#C0202C', '#FF0000', '#2563EB', '#16A34A', '#7C3AED', '#F59E0B', '#FFD000', '#0D9488', '#EC4899', '#000000', '#FFFFFF', '#808080'];
let seed = 42; const rnd = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
const random = Array.from({ length: 5000 }, () => '#' + Math.floor(rnd() * 0xffffff).toString(16).padStart(6, '0'));
let fails = 0, pairs = 0;
for (const p of [...fixed, ...random]) {
  const r = generate({ primary: p });
  for (const [m, t] of Object.entries(r.themes)) for (const c of t.checks) { pairs++; if (!c.pass) { fails++; if (fails < 10) console.log('NO', p, m, c.fg, c.bg, c.ratio); } }
}
// Il primario del progetto di origine non va spostato
const o = generate({ primary: '#C0202C' });
const keep = !o.primary.adjusted && o.primary.onPrimary === 'light' && o.accent.rule === 'gold';
console.log(`${fixed.length + random.length} primari, ${pairs} coppie verificate, ${fails} fallite. Primario di origine invariato: ${keep ? 'sì' : 'NO'}`);
process.exit(fails || !keep ? 1 : 0);
