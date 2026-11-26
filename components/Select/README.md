# Select
La tendina disegnata: scelta singola, con ricerca (combobox) o multipla con le caselle.

**Quando:** da 5 opzioni in su. Fino a 4 usa `Segmented` o `SelectionCard`; per una scelta che crea etichette usa `TagInput`.

**Cosa passi:** il campo è un `ds-control` con `button` dentro (o `ds-select` nativo come ripiego); la lista è `ds-listbox ds-glass--thick` con `ds-option` e `aria-selected`. Sul telefono la lista va in uno `Sheet`.

**Regole**
- L'opzione scelta ha la spunta a destra.
- Nella multipla il campo mostra «3 scelte» oppure le etichette, mai una riga troncata a metà.
