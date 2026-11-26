# Sheet
Il pannello dal basso sul telefono, sopra un velo sfocato; e il foglio d'azione per scegliere tra poche azioni.

**Quando:** scelte rapide, filtri, accesso quando serve, dettagli brevi. Su desktop diventa `Modal` o `Popover`.

**Cosa passi:** `ds-scrim` e `ds-sheet ds-glass--thick` con `ds-sheet__handle` e `ds-overlay-head`. Foglio d'azione: `ds-actionsheet` con due `ds-actionsheet__group ds-glass--thick` (le azioni, poi «Annulla» da solo).

**Regole**
- Si apre in 220 ms, si chiude in 150; il fuoco resta dentro e torna a chi l'ha aperto.
- Il velo non chiude se dentro c'è testo scritto.
- Nel foglio d'azione l'azione distruttiva è rossa e mai la prima.
