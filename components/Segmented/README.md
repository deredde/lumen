# Segmented
Le schede a pillola: scegliere una vista o un filtro dentro la pagina.

**Quando:** 2–4 opzioni brevi che cambiano ciò che si vede sotto («Prossimi · Passati», «Mensile · Annuale»). Per le sezioni di una pagina usa `Tabs`; per i filtri cumulabili i `ds-chip`.

**Cosa passi:** `ds-tabs` con `role="tablist"` e `ds-tab` con `aria-selected`; `ds-tab__tag` per un'etichetta breve («2 mesi gratis»). Filtri: `ds-chips` con `ds-chip` e `aria-pressed`.

**Regole**
- La scelta è chiara (`ink`), mai primaria.
- I chip scorrono in orizzontale sul telefono, non vanno a capo.
