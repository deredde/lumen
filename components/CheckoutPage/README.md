# CheckoutPage (WizardPage)
Un percorso a passi: acquisto, iscrizione, richiesta. Qui l'acquisto in tre passi.

**Struttura**
1. AppBar con indietro (torna al passo prima, non esce) e «Passo 2 di 3» (`ds-progress-steps`).
2. Un solo argomento per passo, con il titolo che dice cosa scegliere.
3. Scelte grandi (SelectionCard) invece di tendine, quando le opzioni sono poche.
4. Riepilogo richiudibile del totale.
5. ActionBar con il totale e «Continua»; all'ultimo passo «Paga € …» con il lucchetto.

**Regole**
- Mai più di cinque passi. Se sono di più, raggruppa.
- I dati inseriti restano se si torna indietro.
- Gli errori si mostrano al «Continua», sul campo, e la pagina scorre fino al primo.
- Da desktop: passi orizzontali in alto (`ds-steps`) e riepilogo a destra (`ds-split`).
