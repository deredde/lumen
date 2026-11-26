# ResultPage
La pagina di esito: riuscito, errore, pagina inesistente, senza rete, senza permesso.

**Quando:** la fine di un percorso o una pagina che non può mostrare il suo contenuto.

**Cosa passi:** `ds-result` con `ds-result__art` (`--ok`, `--bad`, `--brand`) o `ds-result__code` per il 404, titolo, frase e `ds-result__actions`.

**Regole**
- L'esito riuscito di un acquisto importante può diventare un momento (`Moment`).
- L'errore dice cosa fare ora, con un bottone che lo fa.
