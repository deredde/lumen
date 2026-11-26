# Popover
Il fumetto (un po' di contenuto attaccato a un elemento) e il suggerimento (una riga, al passaggio o al fuoco).

**Quando:** il fumetto per spiegazioni con un link o per piccole scelte; il suggerimento solo per dare un nome a un'icona o una scorciatoia.

**Cosa passi:** `ds-popover ds-glass--thick` con `ds-popover__arrow` dentro `ds-pop-anchor`; `ds-tooltip` (pieno `ink`) con `ds-kbd` facoltativo.

**Regole**
- Mai informazioni indispensabili solo nel suggerimento: sul telefono non c'è il passaggio.
- Il fumetto si chiude con Esc e col tocco fuori.
