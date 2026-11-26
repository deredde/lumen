# HomePage
La home di un'app di prenotazione o di servizio, sul telefono.

**Struttura**
1. AppBar grande con saluto e avatar.
2. StatusStrip se c'è qualcosa in corso o in arrivo.
3. Una carta sulla luce del brand con la cosa di oggi (`ds-glass--brand`).
4. Sezioni con SectionHeader: una fila che scorre (`ds-rail`) e una lista.
5. BottomNav con quattro voci.

**Regole**
- La luce del brand appare una volta sola nella schermata.
- Ogni sezione ha il rimando «Vedi tutti» se la lista continua.
- La pagina finisce con spazio per la barra in basso (`ds-page has-nav`).
