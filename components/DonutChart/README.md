# DonutChart
Parti di un totale, quando le parti sono poche (fino a cinque). Il totale sta al centro.

**Uso:** `Lumen.chart.donut(host, { data: [{ name, value, color }], value, label })` più una `ds-legend` con i valori in grassetto.

**Regole**
- Più di cinque parti: BarList.
- La legenda ripete i numeri: la ciambella da sola non si legge.
- Le fette partono da ore 12, in senso orario, dalla più grande.
