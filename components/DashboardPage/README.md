# DashboardPage
La pagina di apertura di un gestionale, da desktop: barra laterale, saluto, numeri, andamento, ultime cose da fare.

**Struttura**
1. `ds-admin`: Sidebar a sinistra (si riduce a icone sotto i 1024 px), contenuto a destra.
2. Greeting o PageHeader con il periodo e l'azione principale.
3. Quattro StatCard (`ds-kpis`).
4. Un grafico grande (LineChart) e uno stretto (DonutChart o BarList) affiancati.
5. DataTable con le ultime righe e il rimando alla lista intera.

**Regole**
- I numeri in alto rispondono a «come va?»; la tabella sotto a «cosa devo fare?».
- Un solo periodo per tutta la pagina, scelto in alto.
- Sotto i 1024 px la barra si riduce a icone; sul telefono si usa la HomePage, non questa.
