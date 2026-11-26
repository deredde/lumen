# LineChart
Andamento nel tempo: una o più linee, con area sotto, tratteggio per previsioni e confronti.

**Uso:** `Lumen.chart.line(host, { labels, series: [{ data, color, area, dash }], height, marker, cursor, format })`. `color` è un numero (serie 1…8) o un colore CSS.

**Varianti**
- **Area:** una serie con `area: true`, per un totale che cresce.
- **Confronto:** periodo attuale pieno, periodo precedente tratteggiato (`dash: true`) e più tenue.
- **Multi-serie:** fino a quattro linee, legenda sopra.

**Regole**
- L'asse Y parte da zero per i totali.
- Il punto evidenziato è l'ultimo valore, o quello sotto il dito.
- Le cifre sull'asse sono compatte (`1,2 k`, `3 M`).
