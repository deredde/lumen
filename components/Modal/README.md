# Modal
La finestra al centro su desktop, larga 480; e la conferma per ciò che non si disfa.

**Quando:** conferme, piccoli moduli, accesso. Sul telefono diventa `Sheet`.

**Cosa passi:** `ds-scrim` e `ds-modal ds-glass--thick` con `ds-overlay-head` (titolo e chiudi), il contenuto, i bottoni in fila a destra.

**Regole**
- Il titolo della conferma è la domanda («Annullare la prenotazione?»), la frase dice la conseguenza, il bottone ha il verbo («Annulla e rimborsa»).
- Ciò che si può disfare non chiede conferma: lo fa e offre «Annulla» nel `Toast`.
