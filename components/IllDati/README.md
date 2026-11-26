# Dati
3 illustrazioni. Si usano con `<div data-ill="nome" data-size="120"></div>` (Lumen.js le disegna) o con `Lumen.ill.render(nome, misura)` (animata di serie).

| Nome | Titolo | Frase tipo | Tipo |
|---|---|---|---|
| `chart-empty` | Nessun dato | Ancora nessun dato per questo grafico | Vuoto |
| `report-empty` | Periodo vuoto | Nessun movimento in questo periodo | Vuoto |
| `history-empty` | Nessuno storico | Le modifiche compaiono qui | Vuoto |

Si muovono da sole, come vuole la regola di default; `data-play="false"` le ferma, `data-play="hover"` le muove solo al passaggio.
