# ListPage
L'elenco con filtri da desktop: cerca, filtra, scegli, agisci.

**Come è fatta:** `ds-admin`; PageHeader con il conteggio e «Nuovo …»; `ds-table-tools` (ricerca, chip dei filtri, «+ Filtro»); DataTable con selezione; con righe scelte la `ds-bulkbar`; Pagination in fondo. Mentre i dati arrivano, lo scheletro della tabella; cambiando filtro, i dati vecchi velati (vedi le attese).

**Sul telefono:** la tabella diventa una List, i filtri vanno in uno Sheet.

**Stati:** vuoto senza dati, EmptyState con `clients-first`; vuoto con filtri, `filter-empty` con «Azzera i filtri».
