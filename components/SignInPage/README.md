# SignInPage
Accesso e verifica: email, poi codice a celle. Niente password da ricordare, se si può.

**Struttura**
1. Marchio, titolo, una riga.
2. Accesso rapido (Apple, Google) sopra, divisore «oppure», email sotto.
3. Codice a 6 cifre (OtpField) che avanza da solo e si incolla; «Rimanda il codice» con il conto alla rovescia.

**Regole**
- Il bottone dice cosa succede («Mandami il codice», non «Avanti»).
- L'errore sul codice svuota le celle e lascia il fuoco sulla prima.
- Termini e privacy linkati sotto il bottone, in `t-meta`.
