# Ricerca e filtri
4 illustrazioni. Si usano con `<div data-ill="nome" data-size="120"></div>` (Lumen.js le disegna) o con `Lumen.ill.render(nome, misura)` (animata di serie).

| Nome | Titolo | Frase tipo | Tipo |
|---|---|---|---|
| `search-empty` | Nessun risultato | Nessun risultato per «…» | Vuoto |
| `filter-empty` | Nessun risultato con questi filtri | Prova con meno filtri | Vuoto |
| `search-start` | Ricerca da iniziare | Scrivi un nome, un luogo, un codice | Primo uso |
| `search-recent` | Nessuna ricerca recente | Le ultime ricerche compaiono qui | Vuoto |

Si muovono da sole, come vuole la regola di default; `data-play="false"` le ferma, `data-play="hover"` le muove solo al passaggio.
