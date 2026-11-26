# ComboChart
Due misure diverse sullo stesso tempo: barre per le quantità, linea per il tasso.

**Quando:** incassi e tasso di presenza, ordini e valore medio. Due unità diverse, due assi.

**Cosa passi:** `Lumen.chart.combo(el, {labels, bars:{data, color}, line:{data, color}, formatBars, formatLine})`. L'asse delle barre a sinistra, quello della linea a destra. Per aree e barre impilate bastano `chart.line` (`area: true`) e `chart.bar` (`stacked: true`).

**Regole**
- Mai due linee con assi diversi: si leggono male.
- La legenda dice l'unità: «Incassi (€)», «Presenze (%)».
