# AppBar
La barra delle pagine interne sul telefono: indietro, titolo, azioni. Grande: il titolo da 28 sotto, che si riduce nella barra quando si scorre.

**Quando:** ogni pagina che non è una delle voci della navigazione in basso.

**Cosa passi:** `ds-appbar` con `ds-icon-btn` indietro, `ds-appbar__title`, `ds-appbar__actions`; `--large` con `ds-appbar__big`. Su un'immagine le icone sono `--glass`.

**Regole**
- Al massimo due azioni a destra; il resto nel menu ⋯.
- Il titolo grande si usa per le liste, quello piccolo per i dettagli.
