# ProductCard
La carta prodotto: immagine quadrata con il preferito, nome, voto, varianti di colore, prezzo e aggiunta rapida.

**Quando:** cataloghi, vetrine, consigliati. Griglia a 2 colonne sul telefono, 4 su desktop.

**Cosa passi:** `a.ds-pcard` con `ds-pcard__media` (slot `--cover`, `ds-icon-btn--fav`, `ds-status`, `ds-pcard__add`), `ds-pcard__body` con nome, `ds-rating--sm`, `ds-pcard__swatches` (`--c`) e `ds-price`.

**Regole**
- L'immagine non porta testo sopra, a parte uno stato e i due bottoni.
- Lo sconto si legge: prezzo nuovo e vecchio barrato.
