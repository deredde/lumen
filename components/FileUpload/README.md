# FileUpload
Il caricamento di file: l'area da trascinare (o toccare) e le righe con l'avanzamento.

**Quando:** documenti, foto, allegati.

**Cosa passi:** `ds-drop` con un `input type="file"` nascosto dentro un `label`, `.is-over` durante il trascinamento; sotto un `ds-glass ds-list` di `ds-file` con `ds-progress`, `.is-error` per l'errore con il motivo.

**Regole**
- Sull'area si scrive cosa si accetta e fino a che peso.
- Ogni file si toglie o si riprova dalla sua riga; il bottone che continua resta spento finché i caricamenti non finiscono.
