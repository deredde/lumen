# Icons
Il set di icone di base: tratto 1,75 su griglia 24, stile Lucide.

**Quando:** ovunque serva un'icona. Nei progetti veri si usa Lucide con lo stesso tratto.

**Cosa passi:** `<svg class="i"><use href="#i-nome"/></svg>` (lo sprite lo mette `Lumen.boot()`) oppure `Lumen.icon('nome')`. `i--sm` per 18 px. L'elenco dei nomi è `Lumen.icons`.

**Regole**
- Le icone ereditano il colore del testo; non si colorano a mano.
- Un'icona da sola ha sempre un `aria-label` sul bottone che la contiene.
