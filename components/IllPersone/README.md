# Persone e catalogo
6 illustrazioni. Si usano con `<div data-ill="nome" data-size="120"></div>` (Lumen.js le disegna) o con `Lumen.ill.render(nome, misura)` (animata di serie).

| Nome | Titolo | Frase tipo | Tipo |
|---|---|---|---|
| `registry-missing` | Non è in elenco | «…» non è tra i contatti | Vuoto |
| `clients-first` | Nessun cliente ancora | Aggiungi il primo cliente | Primo uso |
| `suppliers-first` | Nessun fornitore ancora | Aggiungi il primo fornitore | Primo uso |
| `contact-not-found` | Contatto non trovato | Questo contatto non si trova | Errore |
| `item-not-found` | Prodotto non trovato | Questo prodotto non è a catalogo | Vuoto |
| `duplicate` | Possibile doppione | C'è già qualcuno con questa email | Avviso |

Si muovono da sole, come vuole la regola di default; `data-play="false"` le ferma, `data-play="hover"` le muove solo al passaggio.
