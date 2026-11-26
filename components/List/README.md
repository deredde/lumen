# List
La lista in un solo vetro, con le righe divise da un filo; sul telefono le righe scorrono per rivelare le azioni.

**Quando:** elenchi di cose omogenee (ordini, eventi, contatti, impostazioni).

**Cosa passi:** `ds-glass ds-list` con `ds-item` (`a` o `button` se si apre) e dentro `ds-tile` o `ds-avatar`, `ds-item__body` con titolo e `t-meta`, `ds-item__end` con prezzo (`ds-price`) o stato. Azioni a scorrimento: `ds-swipe` con `ds-swipe__actions` e la riga dentro (`--x` per lo spostamento).

**Regole**
- Il titolo lungo si tronca, il prezzo no.
- Un solo stato per riga, a destra.
- Ciò che si fa scorrendo si può fare anche dal menu della riga.
