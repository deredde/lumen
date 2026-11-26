# Stepper
La quantità: meno, numero, più.

**Quando:** numeri piccoli e interi (biglietti, ospiti, articoli nel carrello). Per numeri grandi o con decimali usa un campo con `AmountField`.

**Cosa passi:** `ds-stepper` (o `--sm` nelle righe) con due `button` e un `output`; `data-min` e `data-max`. I bottoni si spengono ai limiti.

**Regole**
- Sotto il minimo nel carrello, il meno diventa «Togli» (icona cestino).
- Il totale accanto si aggiorna subito.
