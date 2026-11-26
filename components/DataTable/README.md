# DataTable
La tabella dei pannelli: ricerca e filtri sopra, selezione, ordinamento, righe espandibili, barra delle azioni sulle righe scelte, paginazione sotto.

**Quando:** dati da confrontare in colonne, su desktop. Sul telefono la stessa lista diventa `List` con le colonne essenziali.

**Cosa passi:** `ds-table-tools` (ricerca `ds-control`, `ds-chip--filter` con la × e `ds-chip--add`), `ds-table` (`--sticky`) dentro `ds-table-wrap`; colonna `.sel` con `ds-check`, `th[aria-sort]` con `ds-sort`, `.num` per i numeri, `ds-person`, `tr.is-selected`, `tr.is-expanded` e `tr.ds-table__detail`; `ds-bulkbar` che compare con la selezione; `Pagination` in fondo. Dentro `ds-dense` le righe sono da 44.

**Regole**
- La prima colonna dice cos'è la riga; numeri e date a destra, in cifre tabellari.
- Al massimo due azioni a vista per riga; il resto nel ⋯.
- Il clic sulla riga apre il dettaglio (`Drawer`).
