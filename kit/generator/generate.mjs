#!/usr/bin/env node
// Uso: node generator/generate.mjs [brand.config.json] [cartella di uscita]
//      node generator/generate.mjs --primary "#2563EB" [cartella]
// Scrive tokens.json, tokens.css, tailwind.css e contrasti.md. Esce con errore se un contrasto non regge.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { generate, cssVars, tailwindTheme, tokensJson, contrastReport } from './palette.js';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
let cfg = {}, out;
const pi = args.indexOf('--primary');
if (pi >= 0) {
  cfg = JSON.parse(readFileSync(resolve(here, '../brand.config.json'), 'utf8'));
  cfg.primary = args[pi + 1];
  args.splice(pi, 2);
  out = args[0];
} else {
  cfg = JSON.parse(readFileSync(resolve(args[0] || resolve(here, '../brand.config.json')), 'utf8'));
  out = args[1];
}
out = resolve(out || resolve(here, '../dist'));
mkdirSync(out, { recursive: true });

const r = generate(cfg);
writeFileSync(`${out}/tokens.css`, cssVars(r));
writeFileSync(`${out}/tailwind.css`, tailwindTheme(r));
writeFileSync(`${out}/tokens.json`, JSON.stringify(tokensJson(r), null, 1));
writeFileSync(`${out}/contrasti.md`, contrastReport(r));

const failed = Object.entries(r.themes).flatMap(([m, t]) => t.checks.filter((c) => !c.pass).map((c) => `${m}: ${c.fg} su ${c.bg} ${c.ratio}:1 < ${c.min}:1`));
console.log(`Primario ${r.input.hex}${r.primary.adjusted ? ` → ${r.primary.hex}` : ''} · testo ${r.primary.onPrimary === 'light' ? 'chiaro' : 'scuro'} · accento ${r.accent.rule} · ${Object.keys(r.themes).join(' + ')} → ${out}`);
if (failed.length) { console.error('Contrasti non superati:\n' + failed.join('\n')); process.exit(1); }
console.log('Contrasti: tutti superati.');
