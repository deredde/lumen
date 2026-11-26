# CopyField
Un valore da copiare con un tocco: codice invito, IBAN, link, codice sconto.

**Cosa passi:** `ds-copy` con `ds-copy__val` e un `ds-icon-btn` con `ds-copy__btn`. Lumen.js copia, mette `is-copied` per un attimo e, se il browser non lascia copiare, seleziona il testo.

**Regole**
- Dopo la copia: bordo verde e Toast «Copiato».
- I codici in maiuscolo e a gruppi (`Lumen.format`), copiati puliti.
