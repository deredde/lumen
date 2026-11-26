# Ticket
Il ticket di carta: QR, codice, timbro, taglio tratteggiato con le mezzelune; e il mezzo ticket in lista.

**Quando:** biglietti, ricevute, prenotazioni, buoni, carte d'imbarco.

**Cosa passi:** `ds-paper ds-ticket` (con `--cut` per l'altezza del taglio) con `ds-stamp` (`--ok`), `ds-ticket__grid`, `ds-ticket__cut`, `ds-qr`; in lista `ds-paper ds-tkrow` con `ds-tkrow__date`, `__body`, `__end`.

**Regole**
- Il codice sotto il QR in `t-code`, sempre leggibile a voce.
- Il ticket funziona offline; con la luminosità al massimo quando si mostra.
