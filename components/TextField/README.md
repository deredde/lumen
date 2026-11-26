# TextField
Il campo di testo: etichetta sopra, aiuto o errore sotto, alto 48.

**Quando:** ogni dato scritto. Per i dati con un formato (carta, importo, IBAN, telefono, data) usa le schede dedicate: sono lo stesso campo con `data-format`.

**Cosa passi:** `ds-field` con `ds-field__label`, `ds-field__help`, `ds-field__error` (con icona) o `ds-field__ok`. Il campo semplice è `ds-input` (o `ds-textarea`); con prefissi, suffissi, icone e bottoni è `ds-control` con l'`input` dentro e `ds-control__affix`, `ds-control__btn`, `ds-control__end`. Contatore: `data-count="id"` sul campo e `ds-field__count`. Stati: `.is-error`, `.is-valid`, `.is-disabled`; misure `--lg`, forma `--pill`.

**Regole**
- L'etichetta è sempre visibile, in frase, senza due punti. Si segna «(facoltativo)», non l'obbligatorio.
- L'errore dice cosa non va e come rimediare, compare all'uscita dal campo, il campo si sposta di 4 px una volta.
- Il segnaposto è un esempio, mai l'etichetta.
- Testo a 16 px: su iPhone non fa zoom.
