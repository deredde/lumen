# Rating
Il voto a stelle: da dare (cinque bottoni) o da leggere (piccolo, con il numero).

**Quando:** recensioni, valutazioni dopo un servizio.

**Cosa passi:** `ds-rating` con `data-rate` e cinque `button` (`is-on`) per votare; `ds-rating--sm` con `span` per mostrare, seguito da `ds-rating__value` e dal numero di recensioni in `t-meta`.

**Regole**
- Le stelle piene sono `accent-fill`: il voto è «valore».
- Mostrando un voto si scrive sempre il numero («4,6 · 312 recensioni»), mai solo le stelle.
