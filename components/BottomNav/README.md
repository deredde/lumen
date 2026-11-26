# BottomNav
La navigazione in basso a pillola sul telefono, da 3 a 5 voci, con la striscia di stato sopra quando serve.

**Quando:** app con sezioni principali; sopra i 1024 diventa `ds-topnav` o `Sidebar`.

**Cosa passi:** `ds-nav ds-glass--thick` con `ds-nav__item` (icona, etichetta, `aria-current`, `ds-count`). La pagina prende `ds-page has-nav` per lo spazio sotto.

**Regole**
- Etichette di una parola. Mai solo icone.
- La voce attiva sulla luce del primario; i contatori solo su ciò che aspetta.
