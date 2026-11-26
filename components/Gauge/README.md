# Gauge
Un valore rispetto a un obiettivo o a un massimo: occupazione, punteggio, obiettivo del mese.

**Uso:** `Lumen.chart.gauge(host, { value, max, text, label, color })`. Per spazi piccoli c'è l'anello `ds-ring` (vedi Progress).

**Regole**
- Un solo valore per lancetta.
- Il colore cambia solo se il valore ha un significato (sopra soglia = avviso).
