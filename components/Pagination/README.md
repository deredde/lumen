# Pagination
La paginazione delle liste lunghe su desktop, e i punti dei caroselli.

**Quando:** tabelle e risultati oltre le 50 righe. Sul telefono si carica a scorrimento con «Carica altri».

**Cosa passi:** `nav.ds-pager` con `ds-pager__info` («1–25 di 312»), frecce e numeri, la pagina attuale con `aria-current`. Punti: `ds-dots` con `i.is-on`.

**Regole**
- Sempre il totale; i numeri mostrati sono al massimo 7, con «…».
