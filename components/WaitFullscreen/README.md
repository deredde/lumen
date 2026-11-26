# Schermo intero e overlay
Solo nei passaggi grandi: aprire l'app, entrare, cambiare sede, pagare. Mai una rotella sola a schermo intero.

| # | Nome | Classe |
|---|---|---|
| 28 | BootScreen | `ds-boot` con `ds-boot__mark`, `ds-boot__name`, `ds-boot__bar`, `ds-boot__msg` |
| 29 | SignInLoader | `ds-signload`: le iniziali dentro un anello di luce che gira |
| 30 | ContextSwitch | `ds-ctxswitch`: da una sede all'altra; poi il Toast «Ora sei a …» |
| 31 | Dialog busy | Modal con il bottone in `is-loading`; «Annulla» spento, Esc e velo non chiudono |
| 32 | PaymentPending | `ds-paywait`: l'importo in vista, niente «Annulla» |
| 33 | SendingEmail | `ds-sendmail`: l'aeroplanino nella tessera di vetro; alla fine l'illustrazione `mail-sent` |
