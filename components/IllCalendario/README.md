# Calendario e attività
6 illustrazioni. Si usano con `<div data-ill="nome" data-size="120"></div>` (Lumen.js le disegna) o con `Lumen.ill.render(nome, misura)` (animata di serie).

| Nome | Titolo | Frase tipo | Tipo |
|---|---|---|---|
| `today-empty` | Niente in programma oggi | Nessun appuntamento oggi | Vuoto |
| `period-empty` | Settimana libera | Niente in calendario questa settimana | Vuoto |
| `tasks-first` | Nessuna attività | Le attività compaiono qui | Primo uso |
| `all-done` | Tutto fatto | Hai chiuso tutto | Esito |
| `deadlines-empty` | Nessuna scadenza | Nessuna scadenza nei prossimi 30 giorni | Vuoto |
| `tickets-empty` | Nessun biglietto | I tuoi biglietti compaiono qui | Vuoto |

Si muovono da sole, come vuole la regola di default; `data-play="false"` le ferma, `data-play="hover"` le muove solo al passaggio.
