# Esiti
9 illustrazioni. Si usano con `<div data-ill="nome" data-size="120"></div>` (Lumen.js le disegna) o con `Lumen.ill.render(nome, misura)` (animata di serie).

| Nome | Titolo | Frase tipo | Tipo |
|---|---|---|---|
| `done` | Fatto | Tutto è andato a buon fine | Esito |
| `payment-ok` | Pagamento riuscito | Pagato: ti mandiamo la ricevuta | Esito |
| `payment-failed` | Pagamento non riuscito | Il pagamento non è passato | Errore |
| `booking-ok` | Prenotazione fatta | Ci sei: ti aspettiamo | Esito |
| `export-ready` | File pronto | Il file è pronto da scaricare | Esito |
| `import-done` | Importazione completata | 1.284 righe importate | Esito |
| `import-errors` | Importazione con errori | 12 righe da correggere | Avviso |
| `approval-pending` | In attesa di conferma | Lo staff ti risponde a breve | Avviso |
| `deleted` | Eliminato | Spostato nel cestino | Esito |

Si muovono da sole, come vuole la regola di default; `data-play="false"` le ferma, `data-play="hover"` le muove solo al passaggio.
