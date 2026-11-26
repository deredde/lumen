# PhoneField
Il telefono con il prefisso del paese a sinistra e il numero a gruppi.

**Quando:** ogni numero di telefono.

**Cosa passi:** `ds-control` con un `select` del prefisso, `ds-control__sep` e `input type="tel" data-format="phone"`.

**Regole**
- Il prefisso parte dal paese della persona.
- Il numero si salva senza spazi, si mostra a gruppi di 3-3-4.
