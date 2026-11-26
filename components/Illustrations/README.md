# Illustrazioni
68 disegni per stati vuoti, esiti e messaggi, in 10 gruppi. Vetro smerigliato sopra un alone chiaro del brand: prendono tutto dai token, quindi cambiano con il primario e con il tema.

**Come si usano**
- In HTML: `<div class="ds-empty__art ds-empty__art--ill" data-ill="search-empty" data-size="120"></div>`. Lumen.js le disegna all'avvio, già animate; dopo un cambio di pagina, `Lumen.ill.mount(radice)`.
- Un `.ds-empty__art` lasciato vuoto prende da solo `folder-empty`.
- In JS: `Lumen.ill.render('mail-sent', 120)` restituisce l'SVG animato; terzo argomento `false` per fermarlo, `'hover'` per muoverlo solo al passaggio. `Lumen.ill.names` è l'elenco, `Lumen.ill.groups` i gruppi con titoli e frasi tipo.

**Tre misure**
- **M · 120:** pagina vuota, carta grande, esiti (EmptyState, ResultPage).
- **S · 88:** Drawer, Sheet, schede vuote.
- **XS · 56:** righe, tendine, accanto al testo.

**Anatomia:** l'alone (due luci sfocate, primario e accento, tenui), le forme di vetro (riempimento, bordo chiaro, riflesso in alto, ombra morbida), le righe e i dettagli nel colore del testo del primario, il bollino pieno di primario (d'accento per i traguardi), le scintille d'accento negli esiti belli.

**Movimento** (di serie; `data-play="false"` lo spegne, `data-play="hover"` lo lascia al passaggio): il bollino entra con un rimbalzo una volta, l'alone respira ogni 6 secondi, il vetro galleggia di 2 px, e un gesto per tema (la lente oscilla, la campanella suona, le righe d'invio scorrono, il cursore lampeggia, le scintille brillano). Con «riduci animazioni» tutto è fermo.

**Regole**
- Una illustrazione per schermata, mai più larga del titolo che l'accompagna.
- Si muovono sempre, come dice la regola di default. Unica eccezione: una lista che ripete la stessa illustrazione piccola su ogni riga, lì `data-play="false"`.
- Sotto, sempre titolo, frase e un'azione.
