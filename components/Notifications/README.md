# Notifications
Il centro notifiche: un `Popover` largo su desktop, una pagina sul telefono.

**Quando:** ciò che è successo mentre si era altrove.

**Cosa passi:** `ds-glass--thick` con un'intestazione («Segna tutte come lette»), `Segmented` Tutte · Non lette, e righe `ds-notif` (`.is-unread` con il pallino) con avatar o tessera, testo, ora e `ds-notif__actions`.

**Regole**
- Il testo dice chi e cosa: «Luca ha accettato l'invito».
- Le azioni dirette (Accetta, Rifiuta) stanno nella riga.
