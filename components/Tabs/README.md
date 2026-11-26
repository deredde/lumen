# Tabs
Le schede di una pagina, con i contatori di ciò che aspetta. La scheda scelta è una pillola di vetro con dietro due luci del primario che scorrono lente (variante «Deriva»); cambiando scheda la pillola scivola.

**Quando:** sotto l'intestazione di una pagina di dettaglio o di una sezione («Panoramica · Ordini 3 · Documenti · Note»). Per filtrare una lista usa `Segmented`.

**Cosa passi:** `ds-utabs` con `role="tablist"` e `ds-utab` con `aria-selected` e `ds-count--muted`. Sul binario (scelte dentro un riquadro): `ds-tabs` con `ds-tab`, stessa pillola di vetro.

**Regole**
- La pillola di vetro e la sua luce sono sul primario. La luce non viene mai tagliata: la fila ha 30 px d'aria sopra e sotto e sta sopra ciò che la precede.
- Basta cambiare `aria-selected`: lo scivolamento lo fa `bundle.js`. Con «riduci animazioni» la luce sta ferma.
- Intensità e lentezza: `--tg-gi` e `--tg-dur` sulla fila.
- Sul telefono scorrono in orizzontale; non vanno a capo.
