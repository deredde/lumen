# Fab
Il bottone d'azione flottante: l'azione che crea, sul telefono.

**Quando:** una sola azione di creazione che serve da ogni punto della lista («Nuovo ordine», «Scrivi»). Sul desktop diventa un `ds-btn--primary` nell'intestazione.

**Cosa passi:** `ds-fab` (esteso con etichetta), `--round` (solo icona, con `aria-label`), `--glass` (secondario). Posizione: `ds-fab-dock` sopra la navigazione in basso.

**Regole**
- Uno per schermata, mai insieme a una barra d'azione.
- Esteso quando la lista è in cima, tondo quando si scorre.
