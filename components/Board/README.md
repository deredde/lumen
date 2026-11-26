# Board
La bacheca a colonne (kanban): ordini da preparare, richieste, candidature, progetti.

**Quando:** cose che passano da uno stato all'altro e si spostano a mano. Sul telefono una colonna per volta con `Segmented` sopra.

**Cosa passi:** `ds-board` con `ds-board__col` (`ds-board__head` con titolo e `ds-count--muted`), carte `ds-kcard` (`is-dragging` mentre si sposta) e `ds-board__drop` dove cadrà.

**Regole**
- Le carte si spostano anche da tastiera (menu «Sposta in…»).
