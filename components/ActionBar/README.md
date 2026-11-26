# ActionBar
La barra d'azione fissa in basso nei dettagli: prezzo a sinistra, un bottone a destra. Su desktop diventa la carta del prezzo nella colonna laterale.

**Quando:** pagine di dettaglio con un acquisto o una prenotazione.

**Cosa passi:** `ds-actionbar ds-glass--thick` con `ds-actionbar__price` e un `ds-btn--primary`. La pagina prende `ds-page has-actionbar`.

**Regole**
- Un solo bottone. Il prezzo non si tronca mai.
