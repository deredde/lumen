# Documenti e file
12 illustrazioni. Si usano con `<div data-ill="nome" data-size="120"></div>` (Lumen.js le disegna) o con `Lumen.ill.render(nome, misura)` (animata di serie).

| Nome | Titolo | Frase tipo | Tipo |
|---|---|---|---|
| `doc-missing` | Documento mancante | Manca il certificato medico | Avviso |
| `doc-not-found` | Documento non trovato | Questo documento non si trova | Errore |
| `invoice-not-found` | Ricevuta non trovata | La ricevuta 0142 non si trova | Errore |
| `invoices-first` | Nessuna ricevuta | Le ricevute compaiono qui | Primo uso |
| `attachments-empty` | Nessun allegato | Trascina qui i file | Vuoto |
| `folder-empty` | Cartella vuota | Questa cartella è vuota | Vuoto |
| `upload-failed` | Caricamento non riuscito | Il file non si è caricato | Errore |
| `format-unsupported` | Formato non supportato | Questo formato non si può caricare | Errore |
| `file-too-large` | File troppo grande | Il file supera i 20 MB | Errore |
| `sign-pending` | Firma in attesa | Il modulo aspetta la tua firma | Avviso |
| `archive-empty` | Archivio vuoto | Le cose archiviate compaiono qui | Vuoto |
| `trash-empty` | Cestino vuoto | Il cestino è vuoto | Vuoto |

Si muovono da sole, come vuole la regola di default; `data-play="false"` le ferma, `data-play="hover"` le muove solo al passaggio.
