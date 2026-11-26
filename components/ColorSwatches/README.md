# ColorSwatches
La scelta di un colore da una tavolozza: etichette, calendari, profili.

**Cosa passi:** un gruppo `ds-swatches` con `role="radiogroup"` e `data-single`; ogni `ds-swatch` è un bottone `role="radio"` con `--sw` e `aria-checked`. `ds-swatch--add` per un colore libero.

**Regole**
- Ogni campione ha il nome del colore in `aria-label`.
- I colori dei dati prendono le serie dei grafici (`--chart-1…8`): stanno bene nei due temi.
