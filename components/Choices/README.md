# Choices
Interruttore, casella e radio, con l'etichetta che si tocca.

**Quando:** l'interruttore per ciò che vale subito (notifiche, visibilità); la casella per una scelta che si conferma dopo; la radio per una tra poche, quando non servono le carte.

**Cosa passi:** `ds-switch`, `ds-check` (anche `indeterminate` per «alcuni»), `ds-radio`, ognuno dentro un `label.ds-choice` alto 44.

**Regole**
- L'interruttore acceso è primario; la casella e la radio scelte sono `ink`.
- Il gruppo ha un titolo (`fieldset` e `legend`).
