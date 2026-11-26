# InlineEdit
Il testo che si modifica dove sta, senza aprire un modulo.

**Quando:** nomi e titoli brevi in una scheda: il nome di una lista, il titolo di un evento, un'etichetta.

**Cosa passi:** un contenitore con `data-inline`; dentro `ds-inline` (con `ds-inline__text` e `ds-inline__pen`) e `ds-inline-edit` nascosto con l'`input` e due bottoni (`data-save` su quello che salva).

**Regole**
- Invio salva, Esc annulla, il clic fuori salva.
- Solo testo di una riga. Per il resto, la scheda in modifica.
- Dopo il salvataggio, Toast «Nome cambiato» con «Annulla».
