# Sistema e connessione
7 illustrazioni. Si usano con `<div data-ill="nome" data-size="120"></div>` (Lumen.js le disegna) o con `Lumen.ill.render(nome, misura)` (animata di serie).

| Nome | Titolo | Frase tipo | Tipo |
|---|---|---|---|
| `offline` | Sei offline | Sei senza connessione | Errore |
| `not-found-404` | Pagina non trovata | Questa pagina non esiste | Errore |
| `page-error` | Pagina non caricata | Questa pagina non si è caricata | Errore |
| `maintenance` | Manutenzione | Torniamo alle 22:00 | Avviso |
| `plan-upgrade` | Nel piano Pro | Questa funzione è nel piano Pro | Avviso |
| `integration-connect` | Da collegare | Collega il calendario per vederlo qui | Primo uso |
| `update-available` | Aggiornamento disponibile | C'è una versione nuova | Avviso |

Si muovono da sole, come vuole la regola di default; `data-play="false"` le ferma, `data-play="hover"` le muove solo al passaggio.
