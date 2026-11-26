# Steps
I passi di un percorso: orizzontali da tablet in su, compatti sul telefono, verticali in una colonna.

**Quando:** percorsi da 3 a 6 passi (checkout, iscrizione, configurazione, onboarding). Oltre i 6, raggruppa.

**Cosa passi:** `ds-steps` con `ds-step` (`is-done`, `is-current`, `is-error`) e dentro `ds-step__dot`, `ds-step__label`, `ds-step__meta`; `--vertical` con `ds-step__text`. Telefono: `ds-progress-steps` con la riga «Passo 2 di 4» e i tratti.

**Regole**
- I passi fatti si possono riaprire (sono link); quelli dopo no.
- Il passo corrente ha la luce del primario; i fatti la spunta in `ink`.
- Il nome del passo è un sostantivo breve («Spedizione»), non un'istruzione.
