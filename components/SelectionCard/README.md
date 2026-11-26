# SelectionCard
La scelta grande: tutta la carta è il bersaglio, con titolo, descrizione e prezzo. Radio o casella vera dentro.

**Quando:** quando ogni opzione ha bisogno di spiegazione o di un prezzo: spedizione, metodo di pagamento, piano, tipo di account, interessi all'iscrizione, varianti di prodotto.

**Cosa passi:** `label.ds-ocard` con dentro `input` (`ds-radio` o `ds-check`), `ds-ocard__body` e `ds-ocard__end`; `ds-ocard__flag` per un'etichetta («Consigliato»). Varianti: `--tile` (icona sopra, controllo nascosto), `--image` (copertina con slot `--cover` e `ds-ocard__tick`). Griglia: `ds-options` con `--2`, `--3`, `--4` (sul telefono al massimo 2 colonne).

**Regole**
- La scelta fatta prende il primario: fondo `primary-soft` e bordo `primary-text`, perché è un passo di un percorso, non un filtro.
- Una lista di carte di scelta sta in colonna; le tessere stanno in griglia.
- Lo stato si vede anche senza colore: il pallino, la casella o la spunta.
