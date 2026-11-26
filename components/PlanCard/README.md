# PlanCard
Il piano di abbonamento: nome, prezzo, vantaggi e un'azione. Il consigliato ha il bordo d'accento.

**Quando:** pagine dei piani e upgrade.

**Cosa passi:** `ds-glass ds-plan` con `ds-plan__name`, `ds-plan__price`, `ds-plan__benefits`; `.is-featured` e `ds-plan__flag` per il consigliato. Sopra, `Segmented` Mensile · Annuale.

**Regole**
- Una sola CTA primaria in tutta la pagina: sul piano consigliato.
- Il piano attuale lo dice con uno stato («Il tuo piano»), non con un bottone spento.
