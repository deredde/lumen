# ButtonGroup
Bottoni uniti in un solo blocco, e il bottone diviso (azione più menu).

**Quando:** il gruppo per scelte di vista o di formato con 2–4 opzioni brevi («Lista · Griglia · Mappa»); il bottone diviso quando l'azione principale ha varianti («Pubblica» · «Pianifica»).

**Cosa passi:** `ds-btn-group` con `ds-btn` dentro e `aria-pressed`; `data-toggle-group` per farli scegliere da soli. `ds-split-btn` con due `ds-btn--primary`, il secondo apre un `Menu`.

**Regole**
- Il gruppo è una scelta: il premuto è chiaro (`ink`), come le schede.
- Più di quattro opzioni: usa un `Select`.
