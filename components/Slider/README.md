# Slider
Il cursore: un valore o un intervallo, con il numero sopra il manico.

**Quando:** valori approssimati in un intervallo noto (prezzo da–a, distanza, volume). Per un valore esatto aggiungi i campi accanto.

**Cosa passi:** `ds-slider` con un `ds-slider__track`, uno o due `input type="range"` e un `ds-slider__bubble` per manico; `data-prefix` e `data-unit` per il fumetto. Sotto, `ds-slider__scale` con gli estremi.

**Regole**
- Il binario pieno dice il valore scelto; i manici sono grandi 24, l'area di tocco 44.
- Con le frecce si sposta di un passo, con Pagina su/giù di dieci.
