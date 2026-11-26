# Combobox
Il campo che suggerisce mentre scrivi: una scelta sola, o più scelte come pillole.

**Quando:** liste lunghe (più di 7 voci) dove si sa cosa cercare: città, istruttori, clienti, tag. Fino a 7 voci basta Select.

**Cosa passi:** `ds-combo` con `data-combo` (e `data-multi` per le pillole), `ds-combo__box` con l'`input`, poi `ds-combo__list` con le `ds-combo__opt` (`role="option"`, `data-label`, il testo in `ds-combo__lab`). `ds-combo__head` divide in gruppi, `ds-combo__empty` dice cosa fare se non trova niente. Il filtro e l'evidenza li mette Lumen.js.

**Regole**
- La parte trovata è in grassetto, non colorata.
- Vuoto: «Nessun istruttore con "…"» e, se ha senso, «Aggiungi "…"».
- Con la scelta multipla, la pillola si toglie dalla sua croce o con Backspace.
