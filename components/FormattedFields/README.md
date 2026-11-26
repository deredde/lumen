# FormattedFields
I campi con un formato fisso: IBAN, codice fiscale, partita IVA, CAP, data e ora.

**Quando:** dati amministrativi e di fatturazione.

**Cosa passi:** `data-format` = `iban` (gruppi da 4, maiuscolo, verifica del codice di controllo), `cf` (16 caratteri maiuscoli), `vat` (11 cifre), `cap` (5 cifre), `date` (gg/mm/aaaa), `time` (hh:mm). Sempre con `inputmode` giusto.

**Regole**
- Si accetta l'incolla con spazi, trattini e minuscole: il campo li sistema.
- La data scritta e il calendario (`DatePicker`) convivono: si scrive o si sceglie.
