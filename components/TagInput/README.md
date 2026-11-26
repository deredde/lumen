# TagInput
Le etichette dentro il campo: destinatari, parole chiave, scelte multiple brevi.

**Quando:** valori liberi o scelti da un elenco lungo, in numero variabile.

**Cosa passi:** `ds-tags` con `ds-tag` (testo e bottone ×) e un `input` in fondo. Invio o virgola aggiungono, Backspace sul campo vuoto toglie l'ultima.

**Regole**
- Ogni etichetta si toglie con la sua ×, che ha `aria-label`.
- Con un elenco di valori validi, sotto si apre la `Select` con la ricerca.
