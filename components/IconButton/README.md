# IconButton
Il bottone con sola icona, tondo da 44 (36 con `--sm`).

**Quando:** chiudi, indietro, condividi, preferito, altro (⋯).

**Cosa passi:** `ds-icon-btn` con `--raised`, `--glass` (su immagini), `--primary`, `--fav`; `aria-pressed` per gli interruttori; un `ds-count` dentro per le notifiche. Sempre `aria-label`.

**Regole**
- Sopra un'immagine solo `--glass`.
- Il preferito scelto si riempie col colore del primario come testo (`primary-text`).
