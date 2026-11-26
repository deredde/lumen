# StatCard
Il numero chiave con il suo andamento: valore, variazione, linea minima.

**Cosa passi:** `ds-glass ds-stat` con `t-label`, `ds-stat__row` (valore in `t-num-total` e `ds-stat__spark` disegnato con `Lumen.chart.spark`), `ds-delta` (`is-down`, `is-flat`) e il periodo di confronto.

**Regole**
- La variazione dice sempre su cosa («sul mese scorso»).
- Su = buono non è sempre vero: per disdette e tempi di attesa usa `is-down` in verde con una classe tua, o scrivi il senso.
- Quattro per riga al massimo da desktop, due sul telefono.
