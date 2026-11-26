# OtpField
Il codice a celle: verifica via SMS o email, PIN.

**Quando:** codici brevi a cifre (4–8).

**Cosa passi:** `ds-otp` con un `input` per cella (`inputmode="numeric"`, `autocomplete="one-time-code"` sulla prima), `ds-otp__gap` a metà; `--pin` per nascondere le cifre; `.is-error` e `.is-ok`. Quando è pieno manda l'evento `complete` con il codice.

**Regole**
- Si avanza da soli, Backspace torna indietro, incollare riempie tutte le celle.
- Sotto: «Non è arrivato? Rimanda tra 0:42», poi il link.
- Si verifica da solo all'ultima cifra: niente bottone «Verifica».
