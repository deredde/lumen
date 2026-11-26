# Materials
I materiali: vetro sottile, vetro spesso, vetro del brand, pieno, pozzetto, rialzo, carta, metallo e il momento.

**Quando:** `ds-glass` per carte e liste; `ds-glass--thick` per navigazione, sheet, modali, menu e tendine; `ds-glass--brand` per l'oggetto in evidenza (uno per schermata); `ds-paper` per ticket e ricevute; `ds-metal--gold/silver/bronze` per premi e posizioni; `ds-moment` per le schermate di festa.

**Cosa passi:** la classe sul contenitore. Lo sfondo della pagina è `ds-backdrop` con lo slot `--backdrop-image`.

**Regole**
- Niente vetro dentro il vetro; al massimo 3 o 4 vetri per schermata.
- Dentro il vetro campi e righe sono piatti (`ds-well`, `ds-raised`).
- Con «riduci trasparenza» i vetri diventano `glass-solid` da soli.
