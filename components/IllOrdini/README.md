# Ordini e vendite
5 illustrazioni. Si usano con `<div data-ill="nome" data-size="120"></div>` (Lumen.js le disegna) o con `Lumen.ill.render(nome, misura)` (animata di serie).

| Nome | Titolo | Frase tipo | Tipo |
|---|---|---|---|
| `orders-first` | Nessun ordine | Gli ordini compaiono qui | Primo uso |
| `cart-empty` | Carrello vuoto | Il carrello è vuoto | Vuoto |
| `shipping-empty` | Nessuna spedizione | Nessuna spedizione in viaggio | Vuoto |
| `order-shipped` | Ordine spedito | Arriva giovedì | Esito |
| `out-of-stock` | Esaurito | Esaurito: mettiti in lista | Avviso |

Si muovono da sole, come vuole la regola di default; `data-play="false"` le ferma, `data-play="hover"` le muove solo al passaggio.
