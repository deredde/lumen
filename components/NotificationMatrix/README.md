# NotificationMatrix
Quali avvisi arrivano e dove: una riga per avviso, una colonna per canale.

**Cosa passi:** `ds-notifmatrix` (una `table` vera) con le caselle `ds-check` e l'`aria-label` completo («Promemoria via email»).

**Regole**
- Le colonne sono al massimo tre (App, Email, SMS).
- Gli avvisi obbligatori (pagamenti, sicurezza) restano accesi e spenti al tocco, con «Sempre» al posto della casella.
