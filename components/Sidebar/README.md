# Sidebar
La barra laterale dei pannelli su desktop: marca, voci a gruppi, voci annidate, chi sei in fondo. Sotto i 1024 si riduce a sole icone (72).

**Quando:** pannelli di gestione, app con molte sezioni.

**Cosa passi:** `ds-sidebar` (dentro `ds-admin`) con `ds-sidebar__group` (titolo del gruppo), `ds-sidebar__item` con `aria-current`, `ds-count` o `ds-status`, `aria-expanded` per aprire `ds-sidebar__sub`, e `ds-sidebar__foot`.

**Regole**
- Una voce attiva sulla luce del primario; dentro un sottogruppo la voce attiva è chiara.
- Il titolo dei gruppi è un'etichetta, non una voce.
