# Accesso e sicurezza
7 illustrazioni. Si usano con `<div data-ill="nome" data-size="120"></div>` (Lumen.js le disegna) o con `Lumen.ill.render(nome, misura)` (animata di serie).

| Nome | Titolo | Frase tipo | Tipo |
|---|---|---|---|
| `code-sent` | Codice inviato | Ti abbiamo mandato un codice | Esito |
| `password-updated` | Password aggiornata | Usala dal prossimo accesso | Esito |
| `link-expired` | Link scaduto | Questo link è scaduto | Errore |
| `session-expired` | Sessione scaduta | Rientra per continuare | Avviso |
| `access-denied` | Accesso non consentito | Questa pagina non è tra i tuoi permessi | Errore |
| `account-locked` | Account bloccato | Troppi tentativi: riprova tra 15 minuti | Errore |
| `new-device` | Nuovo accesso | Nuovo accesso da un iPhone | Avviso |

Si muovono da sole, come vuole la regola di default; `data-play="false"` le ferma, `data-play="hover"` le muove solo al passaggio.
