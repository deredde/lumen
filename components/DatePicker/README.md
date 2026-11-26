# DatePicker
Il calendario: un giorno o un intervallo, con le scorciatoie e, se serve, il prezzo o la disponibilità sotto il giorno.

**Quando:** date vicine o in un intervallo (prenotazioni, viaggi, report). Per le date lontane note (nascita) il campo scritto basta (`FormattedFields`).

**Cosa passi:** `ds-datepicker ds-glass--thick` (`--double` per due mesi su desktop) con `ds-datepicker__head`, i `ds-chip` delle scorciatoie in `ds-datepicker__presets`, `ds-month` di `ds-month__dow` e `ds-month__day` (`is-today`, `is-out`, `aria-selected`, `is-start`, `is-end`, `is-range`, `aria-disabled`, `has-dot`, `ds-month__price`), e `ds-datepicker__foot`. Sul telefono sta in uno `Sheet` a tutta larghezza.

**Regole**
- La settimana parte da lunedì; oggi ha l'anello.
- I giorni non disponibili sono barrati, non nascosti.
- Nell'intervallo il riepilogo in fondo dice quante notti o giorni.
