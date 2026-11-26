# SearchField
La ricerca a pillola con i suggerimenti sotto, divisi per gruppo, con la parte trovata in evidenza.

**Quando:** in cima alle liste e nella barra in alto. Per la ricerca in tutta l'app usa `CommandPalette`.

**Cosa passi:** `ds-control ds-control--pill` con l'icona e il cancella; sotto, in `ds-pop-anchor`, una `ds-listbox ds-glass--thick` con `ds-listbox__label` e `ds-option` (`mark` sulla parte trovata, `is-active` per quella scelta da tastiera).

**Regole**
- Vuota mostra le ricerche recenti; senza risultati propone di cercare altrove o di creare.
- ↑↓ e Invio scelgono; Esc chiude e lascia il testo.
