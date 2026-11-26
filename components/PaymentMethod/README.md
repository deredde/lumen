# PaymentMethod
I metodi di pagamento salvati.

**Cosa passi:** `ds-paymethod` con `ds-paymethod__brand` (`--brand-bg`), `ds-paymethod__text` e le azioni. `is-default` per quello predefinito, `is-expiring` se scade entro un mese.

**Regole**
- Della carta si mostrano solo le ultime quattro cifre e la scadenza.
- Rimuovere chiede Popconfirm; il predefinito non si rimuove finché ce n'è uno solo.
