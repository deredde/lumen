# Alert
L'avviso dentro la pagina: qualcosa che riguarda questa schermata o questo modulo.

**Quando:** un problema che blocca (pagamento rifiutato), un'attenzione (documento in scadenza), un'informazione utile, una conferma che resta.

**Cosa passi:** `ds-alert` (rosso di serie) con `--warning`, `--info`, `--success`, `--neutral`; icona, `ds-alert__body` con titolo e frase, `ds-alert__actions` facoltative, `ds-alert__close`.

**Regole**
- In cima alla carta o sopra i campi che riguarda.
- Il titolo dice il fatto, la frase come rimediare, il bottone lo fa.
