# PageHeader
La testata di una pagina interna: dove sei, come si chiama, cosa puoi fare.

**Quando:** in cima a ogni pagina di un gestionale o di un'area personale. Sul telefono il suo posto lo prende AppBar.

**Varianti**
- **Semplice:** titolo, una riga di contesto, azioni a destra (una primaria, il resto in secondario o nel menu `more`).
- **Con briciole e stato:** `ds-crumbs` sopra, `ds-status` accanto al titolo, `ds-pagehead__meta` con i dati chiave, `ds-utabs` sotto per le sezioni.
- **Con copertina** (`ds-pagehead--cover`): il titolo sta sulla luce del brand o su un'immagine (`--hero-image`). Per eventi, progetti, luoghi.
- **Identità** (`ds-pagehead__ident`): avatar grande accanto al titolo, per persone e clienti.

**Regole**
- Una sola azione primaria. Le distruttive vanno nel menu.
- Il titolo è il nome della cosa, non del tipo («Ordine 4821», non «Dettaglio ordine»).
- Le meta sono al massimo quattro, con icona.
