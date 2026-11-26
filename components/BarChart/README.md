# BarChart
Confronto tra categorie o periodi: barre verticali semplici, raggruppate o impilate.

**Uso:** `Lumen.chart.bar(host, { labels, series, stacked, highlight })`.

**Varianti**
- **Semplice con evidenza:** `highlight: i` lascia piena la barra scelta e attenua le altre. Per «oggi», «questo mese».
- **Raggruppate:** due o tre serie affiancate (anno su anno).
- **Impilate:** parti di un totale; la serie più importante sta in basso.

**Regole**
- Barre con l'angolo tondo solo in cima.
- Più di 12 barre: usa una linea.
- Etichette lunghe: usa BarList (orizzontale).
