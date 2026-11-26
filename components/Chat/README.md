# Chat
La conversazione: bolle, giorno, «sta scrivendo», scrittura; e i commenti.

**Quando:** messaggi tra persone, assistenza, commenti su un oggetto.

**Cosa passi:** `ds-chat` con `ds-chat__day`, `ds-bubble` (`--me` per i propri, sulla luce del primario), `ds-bubble__meta`, `ds-typing`; in fondo `ds-composer ds-glass--thick` con `textarea` e il bottone invia. Commenti: `ds-comment` con avatar e corpo.

**Regole**
- Le bolle consecutive dello stesso autore si raggruppano; l'ora solo sull'ultima.
