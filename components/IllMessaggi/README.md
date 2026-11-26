# Email e messaggi
9 illustrazioni. Si usano con `<div data-ill="nome" data-size="120"></div>` (Lumen.js le disegna) o con `Lumen.ill.render(nome, misura)` (animata di serie).

| Nome | Titolo | Frase tipo | Tipo |
|---|---|---|---|
| `mail-sent` | Email inviata | Email inviata a … | Esito |
| `mail-recovery` | Email di recupero inviata | Ti abbiamo scritto | Esito |
| `mail-verify` | Conferma l'email | Apri il link che ti abbiamo mandato | Avviso |
| `invite-sent` | Invito inviato | Invito inviato a … | Esito |
| `mail-bounced` | Email non arrivata | L'email a … non è arrivata | Errore |
| `inbox-empty` | Nessun messaggio | Le conversazioni compaiono qui | Vuoto |
| `notifications-empty` | Nessuna notifica | Nessuna notifica per ora | Vuoto |
| `all-read` | Tutto letto | Hai letto tutto | Esito |
| `comments-first` | Nessun commento | Scrivi il primo commento | Primo uso |

Si muovono da sole, come vuole la regola di default; `data-play="false"` le ferma, `data-play="hover"` le muove solo al passaggio.
