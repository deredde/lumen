# DateRangePicker
Un periodo: dal giorno al giorno, con le scorciatoie.

**Quando:** report, filtri, soggiorni, pause dell'abbonamento.

**Cosa passi:** `ds-range` con `ds-range__presets` (chip con `aria-pressed`, `data-single="aria-pressed"`), `ds-range__fields` con due `ds-control`, e il mese `ds-rcal` con `ds-rcal__d` e gli stati `is-start`, `is-in`, `is-end`, `is-out`.

**Regole**
- Sul telefono si apre in uno Sheet, da desktop in un Popover con due mesi.
- Sotto, il riepilogo in parole: «12 notti, dal 3 al 15 febbraio».
