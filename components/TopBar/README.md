# TopBar
La barra in alto a pillola, che galleggia: marca a sinistra, profilo a destra; su desktop la navigazione al centro.

**Quando:** in ogni pagina principale.

**Cosa passi:** `ds-topbar ds-glass--thick` con `ds-brand` (`ds-brand__mark` con l'iniziale o il logo), al centro su desktop `ds-topnav` con `ds-nav__item` e `aria-current`, a destra icone e `ds-avatar`.

**Regole**
- Sul telefono la navigazione va in basso (`BottomNav`), la barra tiene marca e profilo.
- La voce attiva è sulla luce del primario: è la navigazione.
