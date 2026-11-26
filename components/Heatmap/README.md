# Heatmap
Intensità su una griglia: presenze per giorno, ore di punta per giorno della settimana.

**Uso:** `ds-heat` con celle `<i data-v="0…5">` (o `Lumen.chart.heat(host, valori)`), `ds-heat-scale` sotto. I colori sono `--chart-seq-1…5`.

**Regole**
- Cinque livelli bastano. Lo zero è lo sfondo della cella.
- Le righe sono i giorni (lun → dom), le colonne le settimane o le ore.
- Al tocco o al passaggio: il valore esatto in un tooltip.
