# Palette
Il generatore dal vivo: scegli un primario e tutta l'anteprima si ricalcola, con i contrasti verificati.

**Quando:** per provare un colore di marca prima di rigenerare i token (vedi `adattare.md`).

**Cosa passi:** `Lumen.recolor('#2563EB', { target, mode })` applica i colori a un contenitore; `Lumen.palette.generate({ primary })` restituisce token e verifiche, `Lumen.palette.contrastReport(r)` l'elenco delle coppie.

**Regole**
- Si cambia solo il primario. Accento, neutri, stati, grafici e ombre seguono.
- Se il primario non regge il contrasto col suo testo, il generatore sposta solo la luminosità, mai la tinta.
- Il risultato si porta nel progetto con `node generator/generate.mjs --primary "#…"` (kit in `kit/`).
