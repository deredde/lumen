# TimePicker
L'ora: a segmenti nel campo (desktop) o a ruota (telefono). Per gli orari a disponibilità usa `Slots`.

**Quando:** un'ora libera (sveglia, promemoria, inizio di un evento).

**Cosa passi:** `ds-time` con due `span` (`is-active` sul segmento a fuoco); oppure `ds-wheel` con due `ds-wheel__col` e lo `span.is-active` al centro. Per scriverla: `data-format="time"`.

**Regole**
- 24 ore, minuti a passi di 5 se non serve di più.
- Frecce su e giù cambiano il segmento a fuoco.
