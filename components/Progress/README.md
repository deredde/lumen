# Progress
L'avanzamento: la barra (determinata o no) e l'anello.

**Quando:** caricamenti, invii, traguardi (profilo completo al 64%, 3 lezioni su 5).

**Cosa passi:** `ds-progress` con `ds-progress__track` e `ds-progress__bar` (`--p` in percentuale); `.is-indeterminate`, `--ok`, `--thin`. Anello: `ds-ring` con `--p` (numero 0–100) e il numero dentro; `--lg`, `--accent`, `--ok`.

**Regole**
- Sotto i 2 secondi niente barra; dai 10 in su, quanto manca.
- L'anello d'accento solo per traguardi di valore.
