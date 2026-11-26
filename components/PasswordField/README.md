# PasswordField
La password con «mostra» e, quando la si crea, la forza e le regole.

**Quando:** accesso (solo «mostra») e creazione o cambio password (forza e regole).

**Cosa passi:** `ds-control` con `input type="password"` e un `ds-control__btn` con `data-reveal`. Per la forza: `data-strength="id"` sul campo e `ds-strength` con quattro `<i>` e `ds-strength__word`; regole in `ds-rules` con `data-rule` (`len`, `case`, `num`, `sym`). Il calcolo è `Lumen.check.password()`.

**Regole**
- Le regole si spuntano mentre si scrive, non diventano errori.
- All'accesso niente forza: solo «Password dimenticata?» sotto.
