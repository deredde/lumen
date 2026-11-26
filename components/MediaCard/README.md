# MediaCard
La carta media: copertina 16:7 che sfuma nel corpo, la data a timbro di carta, le pillole, il prezzo.

**Quando:** liste di eventi, corsi, luoghi, articoli. Sul telefono a colonna o in una fila che scorre (`ds-rail`).

**Cosa passi:** `a.ds-mcard.ds-glass` con `ds-mcard__head` (`ds-mcard__cover` con lo slot `--cover`, `ds-status`, `ds-mcard__date`), `ds-mcard__body` (etichetta, titolo, `ds-mcard__foot` con `ds-pills` e `ds-price`). Griglia: `ds-cards` (1, 2, 3 colonne).

**Regole**
- Senza immagine la copertina è la luce del brand.
- Uno stato per carta, in alto a sinistra.
