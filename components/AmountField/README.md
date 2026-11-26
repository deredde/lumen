# AmountField
L'importo che si formatta mentre si scrive: punto per le migliaia, virgola per i decimali.

**Quando:** prezzi, donazioni, ricariche, budget, percentuali.

**Cosa passi:** `input` con `data-format="amount"` (o `percent`) e `inputmode="decimal"` in un `ds-control` con `ds-control__affix` «€» o «%». `ds-control--amount` per l'importo grande al centro di un flusso; sotto, i `ds-chip` con le cifre suggerite. Il valore si legge con `Lumen.format.amount`.

**Regole**
- Il simbolo sta fuori dal valore e non si cancella.
- Il cursore resta dove si stava scrivendo anche quando compaiono i punti.
