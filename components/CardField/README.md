# CardField
I dati della carta: numero a gruppi con il circuito riconosciuto, scadenza MM/AA, codice di sicurezza, nome.

**Quando:** pagamento con carta, quando il progetto non usa i campi del fornitore (Stripe Elements e simili prendono lo stesso aspetto passando i token).

**Cosa passi:** `data-format="card"` con `ds-cardbrand` dentro `ds-control__end`; `data-format="expiry"` e `data-format="cvc"` in `ds-fields--2`. L'anteprima facoltativa è `ds-cardpreview` con `data-card-preview="num|exp|name"`. Controlli: `Lumen.check.card` (Luhn) e `Lumen.check.expiry`.

**Regole**
- Il campo diventa verde a numero completo e valido, rosso se completo e sbagliato; prima no.
- Mai il nome del circuito per indovinare: compare solo quando le prime cifre lo dicono.
- `autocomplete="cc-number"`, `cc-exp`, `cc-csc`, `cc-name`: il telefono propone la carta salvata.
